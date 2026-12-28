import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {runCli} from "../scripts/run-cli.mjs";
import {parse} from "yaml";

const REPO=path.resolve(import.meta.dirname,".."),TEMP_ROOT=fs.realpathSync.native(os.tmpdir());
// Resolve Git's shell from its reported installation, without assuming a host path.
const gitExec=spawnSync("git",["--exec-path"],{encoding:"utf8"});
const shells=["sh",...(process.platform==="win32"&&gitExec.status===0?
 [path.resolve(gitExec.stdout.trim(),"../../../bin/sh.exe"),path.resolve(gitExec.stdout.trim(),"../../../usr/bin/sh.exe")]:[])];
const SH=shells.find(command=>spawnSync(command,["-c","exit 0"]).status===0)??"sh";
const BASH=path.isAbsolute(SH)?path.join(path.dirname(SH),"bash.exe"):"bash";
const HAVE_PWSH=spawnSync("pwsh",["-NoProfile","-Command","exit 0"]).status===0;
const HAVE_SH=spawnSync(SH,["-c","exit 0"]).status===0;
const HAVE_GIT=spawnSync("git",["--version"]).status===0;
if(process.env.REQUIRE_PWSH==="1")assert.ok(HAVE_PWSH&&HAVE_SH&&HAVE_GIT,"required PowerShell, sh or git is missing");
const opts={skip:(!HAVE_PWSH||!HAVE_SH||!HAVE_GIT)&&"PowerShell, sh and git are required"};
const dirs=[];
test.after(()=>dirs.forEach(d=>{
 const resolved=fs.realpathSync.native(d),relative=path.relative(TEMP_ROOT,resolved);
 assert.ok(relative&&!path.isAbsolute(relative)&&relative!==".."&&!relative.startsWith(`..${path.sep}`)&&path.basename(resolved).startsWith("commit-fixture-"),"cleanup must stay inside its temporary fixture root");
 fs.rmSync(resolved,{recursive:true,force:true});
}));

// Each original allowed scope is checked by execution, including historical learn-kit.
const ORIGINAL_SCOPES=["learn-kit","diagram-kit","explain-kit","marketplace","ci","scripts","deps","infra","docs-rule","docs-adr","docs-guide","docs-runbook","docs-spec","release"];
const cases=[
 {subject:"feat(html-guide-kit): add guide contract",pass:true},
 {subject:"feat(communication-kit): add communicate contract",pass:true},
 {subject:"feat(communications-kit): reject misspelled scope",pass:false},
 {subject:"chore(communication-kit): reject unsupported type",pass:false},
 {subject:"feat(communication-kit):reject missing separator space",pass:false},
 ...ORIGINAL_SCOPES.map(scope=>({subject:`test(${scope}): retain accepted scope`,pass:true})),
 {subject:"feat(future-kit): reject unknown scope",pass:false},
 {subject:"chore(html-guide-kit): reject unsupported type",pass:false},
 {subject:"feat(html-guide-kit):reject missing separator space",pass:false},
];

async function execute(command,args,cwd,input,env={}){
 return runCli(command,args,{cwd,input,timeoutMs:60000,env:{...process.env,GIT_CONFIG_NOSYSTEM:"1",GIT_CONFIG_GLOBAL:path.join(cwd,"empty-gitconfig"),...env}});
}
async function git(d,args,input){
 const r=await execute("git",args,d,input);assert.equal(r.status,0,r.stdout+r.stderr);return r.stdout.trim();
}
async function fixture(withMain=true, install=true){
 const d=fs.mkdtempSync(path.join(TEMP_ROOT,"commit-fixture-"));dirs.push(d);
 fs.mkdirSync(path.join(d,"scripts"));
 for(const name of ["install-hooks.ps1","validate-commits.sh","validate-commits.ps1"]){
  fs.copyFileSync(path.join(REPO,"scripts",name),path.join(d,"scripts",name));
 }
 await git(d,["init","--initial-branch=feature/307-commit-fixture"]);
 await git(d,["config","--local","user.name","Commit Fixture"]);
 await git(d,["config","--local","user.email","fixture@example.invalid"]);
 await git(d,["config","--local","commit.gpgsign","false"]);
 const tree=await git(d,["mktree"],""),base=await git(d,["commit-tree",tree,"-m","test(scripts): seed temporary fixture"]);
 await git(d,["update-ref","HEAD",base]);
 if(withMain)await git(d,["update-ref","refs/remotes/origin/main",base]);
 if(!install)return {d,tree,base};
 const installed=await execute("pwsh",["-NoProfile","-File","./scripts/install-hooks.ps1"],d);
 assert.equal(installed.status,0,installed.stdout+installed.stderr);
 assert.ok(fs.existsSync(path.join(d,".git/hooks/commit-msg")));
 assert.ok(fs.existsSync(path.join(d,".git/hooks/pre-push")));
 return {d,tree,base};
}
async function objectWithSubject(f,subject,parent=f.base){
 // Plumbing creates isolated objects for rejection tests; it never bypasses real repo hooks.
 return git(f.d,["commit-tree",f.tree,"-p",parent,"-m",subject]);
}

function checkStaleMain(result,local,remote){
 assert.equal(result.status,1,result.stdout+result.stderr);
 // Git fetch can write progress before the two unformatted exception lines.
 assert.deepEqual(result.stderr.split(/\r?\n/).slice(-3),[
  "System.Management.Automation.RuntimeException",
  `Local main (${local}) differs from origin/main (${remote}). Local branch preserved. Review before retrying.`,""
 ]);
 assert.doesNotMatch(result.stdout,/Done!|git push/);
}

test("incremental bare setup refuses stale main before adding a tree and never suggests pushing main",opts,async()=>{
 const f=await fixture(false,false);
 const root=path.join(f.d,"workspace"),project=path.join(root,path.basename(f.d));
 fs.mkdirSync(root);
 await git(f.d,["update-ref","refs/heads/main",f.base]);
 const url=f.d.replaceAll("\\","/");
 const setup=()=>execute("pwsh",["-NoProfile","-NonInteractive","-Command",`
  try {
   & $env:FIXTURE_SCRIPT -RepoUrl $env:FIXTURE_URL
   if (-not $?) { exit 1 }
  } catch {
   [Console]::Error.WriteLine($_.Exception.GetType().FullName)
   [Console]::Error.WriteLine($_.Exception.Message)
   exit 1
  }`],root,undefined,{FIXTURE_SCRIPT:path.join(REPO,"scripts/clone-bare.ps1"),FIXTURE_URL:url});
 await git(root,["clone","--bare",url,path.join(project,".bare")]);
 fs.writeFileSync(path.join(project,".git"),"gitdir: ./.bare\n");
 const newer=await objectWithSubject(f,"test(scripts): newer main");
 await git(f.d,["update-ref","refs/heads/main",newer]);
 const stale=await setup();
 checkStaleMain(stale,f.base,newer);
 assert.throws(()=>checkStaleMain({...stale,status:0},f.base,newer),assert.AssertionError);
 const wrongType=stale.stderr.replaceAll("System.Management.Automation.RuntimeException","System.InvalidOperationException");
 assert.throws(()=>checkStaleMain({...stale,stderr:wrongType},f.base,newer),assert.AssertionError);
 assert.throws(()=>checkStaleMain(stale,newer,f.base),assert.AssertionError);
 assert.equal(await git(project,["rev-parse","refs/heads/main"]),f.base);
 assert.equal(await git(project,["rev-parse","refs/remotes/origin/main"]),newer);
 assert.equal(fs.existsSync(path.join(project,"main")),false);
 // Only the isolated fixture owner reconciles the local ref.
 await git(project,["update-ref","refs/heads/main",newer,f.base]);
 const ok=await setup();assert.equal(ok.status,0,ok.stdout+ok.stderr);
 assert.match(ok.stdout,/feature\/<Issue>-<slug>/);assert.match(ok.stdout,/Owner/);assert.doesNotMatch(ok.stdout,/git push/);
 assert.equal(await git(path.join(project,"main"),["rev-parse","HEAD"]),newer);
 assert.equal((await setup()).status,0);
 const next=await objectWithSubject(f,"test(scripts): main moved again",newer);
 await git(f.d,["update-ref","refs/heads/main",next]);
 checkStaleMain(await setup(),newer,next);
 assert.equal(await git(path.join(project,"main"),["rev-parse","HEAD"]),newer);
});

function fixtureHooks(d,reported){
 // Git may expand a Windows short path. Only the parent must already exist.
 assert.ok(path.isAbsolute(reported));
 assert.equal(path.basename(reported),"hooks");
 const parent=path.join(d,".git");
 assert.ok(fs.lstatSync(parent).isDirectory());
 const actual=fs.realpathSync.native(path.dirname(reported));
 assert.equal(actual,fs.realpathSync.native(parent));
 const hooks=path.join(actual,"hooks");
 const existing=fs.lstatSync(hooks,{throwIfNoEntry:false});
 if(existing)assert.ok(existing.isDirectory());
 return hooks;
}

test("linked worktree installs where Git runs hooks, preserving custom paths and foreign hooks",opts,async()=>{
 const f=await fixture(true,false),linked=path.join(f.d,"linked tree");
 await git(f.d,["worktree","add","--detach",linked,f.base]);
 fs.cpSync(path.join(f.d,"scripts"),path.join(linked,"scripts"),{recursive:true});
 const install=()=>execute("pwsh",["-NoProfile","-File","./scripts/install-hooks.ps1"],linked);
 const hooks=fixtureHooks(f.d,await git(linked,["rev-parse","--path-format=absolute","--git-path","hooks"]));
 assert.throws(()=>fixtureHooks(f.d,path.join(linked,"hooks")),assert.AssertionError);
 assert.throws(()=>fixtureHooks(f.d,path.join(f.d,".git","other")),assert.AssertionError);
 const pre=path.join(hooks,"pre-push"),msg=path.join(hooks,"commit-msg");
 fs.mkdirSync(hooks,{recursive:true});
 fs.writeFileSync(pre,"custom");
 assert.notEqual((await install()).status,0);
 assert.equal(fs.readFileSync(pre,"utf8"),"custom");assert.equal(fs.existsSync(msg),false);
 fs.renameSync(pre,path.join(hooks,"pre-push.saved"));
 const result=await install();assert.equal(result.status,0,result.stdout+result.stderr);
 assert.ok(fs.existsSync(pre));assert.ok(fs.existsSync(msg));
 fs.writeFileSync(path.join(linked,"message"),"bad subject\n");
 const rejected=await execute("git",["hook","run","commit-msg","--","message"],linked);
 assert.equal(rejected.status,1);assert.match(rejected.stdout+rejected.stderr,/Commit message does not match/);
 await git(linked,["config","--local","core.hooksPath","custom-hooks"]);
 const custom=await install();assert.notEqual(custom.status,0);assert.match(custom.stderr,/core.hooksPath/);
 assert.equal(await git(linked,["config","--get","core.hooksPath"]),"custom-hooks");
 assert.equal(fs.existsSync(path.join(linked,"custom-hooks")),false);
});

const workflow=name=>parse(fs.readFileSync(path.join(REPO,".github/workflows",name+".yml"),"utf8"));
test("PR feedback reports the commit validator independently of later CI failures",opts,async()=>{
 const f=await fixture(true,false);
 const assemble=workflow("comment-on-pr").jobs.comment.steps.find(step=>step.id==="assemble");
 const script=assemble.run.replace("${{ github.event.workflow_run.pull_requests[0].number }}","1");
 fs.mkdirSync(path.join(f.d,"artifact"));
 for(const [line,heading] of [["[OK] 1 commit(s) validated","All Pass"],["[FAIL] 1 of 1 commit(s) failed","Validation Failed"],["unavailable",null]]){
  fs.writeFileSync(path.join(f.d,"artifact/validate-commits-output.txt"),line+"\n");
  const result=await execute(BASH,["-e","-c",script],f.d,undefined,{GITHUB_OUTPUT:"outputs",RUNNER_TEMP:".",CI_CONCLUSION:"failure"});
  assert.equal(result.status,0,result.stderr);
  if(!heading){assert.match(fs.readFileSync(path.join(f.d,"outputs"),"utf8"),/skip_comment=true/);continue;}
  const body=fs.readFileSync(path.join(f.d,"comment-body.md"),"utf8");
  assert.ok(body.includes(heading));assert.doesNotMatch(body,/--force|origin\/develop/);
 }
});

test("actual CI script pins PR endpoints, fails on invalid subjects and never reuses stale main",opts,async()=>{
 const f=await fixture(true,false);
 const range=workflow("ci").jobs.validate.steps.find(step=>step.id==="range");
 const run=env=>execute(BASH,["-c",range.run],f.d,undefined,{GITHUB_OUTPUT:"outputs",...env});
 await git(f.d,["update-ref","refs/heads/main",f.base]);
 await git(f.d,["remote","add","origin","."]);
 const good=await objectWithSubject(f,"test(ci): valid"),bad=await objectWithSubject(f,"invalid");
 await git(f.d,["update-ref","HEAD",good]);
 const push={GITHUB_EVENT_NAME:"push",GITHUB_SHA:good};
 const valid=await run(push);assert.equal(valid.status,0,valid.stderr);checkedRange(valid,{pass:true});
 assert.equal(fs.readFileSync(path.join(f.d,"outputs"),"utf8").trim(),"base="+f.base);
 await git(f.d,["remote","set-url","origin","./missing-local-origin"]);
 const missing=await run(push);assert.notEqual(missing.status,0);assert.match(missing.stderr,/missing-local-origin/);
 for(const head of [good,bad]){
  const merge=await git(f.d,["commit-tree",f.tree,"-p",f.base,"-p",head,"-m","Merge candidate"]);
  await git(f.d,["update-ref","HEAD",merge]);
  const pr={GITHUB_EVENT_NAME:"pull_request",PR_BASE:f.base,PR_HEAD:head,GITHUB_SHA:merge};
  const result=await run(pr);assert.equal(result.status,head===good?0:1,result.stderr);checkedRange(result,{pass:head===good});
  for(const drift of [{PR_HEAD:""},{PR_BASE:head},{GITHUB_SHA:head}]){
   assert.notEqual((await run({...pr,...drift})).status,0);
  }
 }
});

test("A6 refuses to borrow a checker from a working tree or a different commit",opts,async()=>{
 const f=await fixture(true,false);
 const resolve=workflow("a6").jobs.a6.steps.find(step=>step.name==="Resolve the checker");
 const run=sha=>execute(BASH,["-c",resolve.run],f.d,undefined,{A6_BASE_SHA:sha,RUNNER_TEMP:"."});
 fs.writeFileSync(path.join(f.d,"scripts","check-a6.mjs"),"trusted\n");
 assert.notEqual((await run(f.base)).status,0);
 await git(f.d,["add","scripts/check-a6.mjs"]);
 const tree=await git(f.d,["write-tree"]);
 const base=await git(f.d,["commit-tree",tree,"-p",f.base,"-m","test(ci): base checker"]);
 await git(f.d,["update-ref","HEAD",base]);
 fs.writeFileSync(path.join(f.d,"scripts","check-a6.mjs"),"untrusted\n");
 assert.notEqual((await run(f.base)).status,0);
 const result=await run(base);assert.equal(result.status,0,result.stderr);
 assert.equal(fs.readFileSync(path.join(f.d,"check-a6.mjs"),"utf8"),"trusted\n");
});
function expected(r,c,context){
 assert.equal(r.status,c.pass?0:1,`${context}: ${c.subject}\n${r.stdout}${r.stderr}`);
}
function checkedRange(r,c){
 assert.match(r.stdout+r.stderr,c.pass?/\[OK\] 1 commit\(s\) validated/:/\[FAIL\] 1 of 1 commit\(s\) failed/);
 assert.doesNotMatch(r.stdout+r.stderr,/no commits in range/);
}

test("generated commit-msg hook accepts html-guide-kit, communication-kit and all original scopes, rejects invalid subjects",opts,async()=>{
 const f=await fixture(),message=path.join(f.d,"message.txt");
 for(const c of cases){
  fs.writeFileSync(message,c.subject+"\n\nRefs: #1\n");
  const r=await execute(SH,[".git/hooks/commit-msg",message],f.d);expected(r,c,"commit-msg");
  if(!c.pass)assert.match(r.stdout+r.stderr,/Commit message does not match required format/);
 }
 assert.equal(await git(f.d,["rev-parse","HEAD"]),f.base);
});

test("Shell and PowerShell bulk validators execute the same positive and negative commit cases",opts,async()=>{
 const f=await fixture();
 for(const c of cases){
  const sha=await objectWithSubject(f,c.subject),range=`${f.base}..${sha}`;
  const shell=await execute(SH,["scripts/validate-commits.sh",range],f.d);expected(shell,c,"Shell validator");checkedRange(shell,c);
  const pwsh=await execute("pwsh",["-NoProfile","-File","./scripts/validate-commits.ps1","-Range",range],f.d);expected(pwsh,c,"PowerShell validator");checkedRange(pwsh,c);
 }
 assert.equal(await git(f.d,["rev-parse","HEAD"]),f.base);
});

test("valid empty ranges pass, missing main fails in validators and first-push hook",opts,async()=>{
 const f=await fixture(false);
 for(const [command,args] of [[SH,["scripts/validate-commits.sh"]],["pwsh",["-NoProfile","-File","./scripts/validate-commits.ps1"]]]){
  const empty=await execute(command,[...args,"HEAD..HEAD"],f.d);
  assert.equal(empty.status,0);assert.match(empty.stdout,/no commits in range/);
  for(const extra of [[],["refs/remotes/origin/missing..HEAD"]]){
   const missing=await execute(command,[...args,...extra],f.d);
   assert.equal(missing.status,2,missing.stdout+missing.stderr);
   assert.match(missing.stderr,/cannot read range/);
  }
 }
 const input=`refs/heads/feature/307-test ${f.base} refs/heads/feature/307-test ${"0".repeat(40)}\n`;
 const hook=await execute(SH,[".git/hooks/pre-push","fixture","local-fixture"],f.d,input);
 assert.equal(hook.status,1);assert.match(hook.stderr,/fetch origin\/main/);
});

test("generated pre-push hook validates existing and new-branch ref ranges without remote writes",opts,async()=>{
 const f=await fixture(),zero="0".repeat(40);
 for(const c of cases){
  const sha=await objectWithSubject(f,c.subject);
  for(const remote of [f.base,zero]){
   const input=`refs/heads/feature/307-commit-fixture ${sha} refs/heads/feature/307-commit-fixture ${remote}\n`;
   const r=await execute(SH,[".git/hooks/pre-push","fixture","local-fixture"],f.d,input);expected(r,c,"pre-push");checkedRange(r,c);
   if(!c.pass)assert.match(r.stdout+r.stderr,/pre-push hook: validation failed/);
  }
 }
 assert.equal(await git(f.d,["rev-parse","HEAD"]),f.base);
});

test("generated pre-push hook rejects an invalid ref even alongside a valid html-guide-kit ref",opts,async()=>{
 const f=await fixture(),good=await objectWithSubject(f,"feat(html-guide-kit): add guide contract"),bad=await objectWithSubject(f,"feat(future-kit): reject unknown scope");
 const input=`refs/heads/feature/307-good ${good} refs/heads/feature/307-good ${f.base}\nrefs/heads/feature/307-bad ${bad} refs/heads/feature/307-bad ${f.base}\n`;
 const r=await execute(SH,[".git/hooks/pre-push","fixture","local-fixture"],f.d,input);
 assert.equal(r.status,1,r.stdout+r.stderr);assert.match(r.stdout+r.stderr,/\[OK\] 1 commit\(s\) validated/);assert.match(r.stdout+r.stderr,/\[FAIL\] 1 of 1 commit\(s\) failed/);
 assert.match(r.stdout+r.stderr,/pre-push hook: validation failed/);
});
