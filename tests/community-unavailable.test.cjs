const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const communityJs = fs.readFileSync(path.join(root, "community.js"), "utf8");
const communityCss = fs.readFileSync(path.join(root, "community.css"), "utf8");

test("discussion load failures use an inline, plain-language notice with a retry action", () => {
  assert.match(communityJs, /Reader feedback and discussion are temporarily unavailable\./);
  assert.match(communityJs, /We couldn't load reader comments or article reviews just now\./);
  assert.match(communityJs, /The article itself is unaffected, so you can continue reading\./);
  assert.match(communityJs, /button\("Try again", "community-outline-button"/);
  assert.match(communityJs, /function showCommunityUnavailable\(\)/);
  assert.match(communityJs, /root\.classList\.add\("community-is-unavailable"\)/);
  assert.doesNotMatch(communityJs, /message\("The discussion is temporarily unavailable/);
});

test("unavailable discussion controls are hidden while the inline explanation is shown", () => {
  assert.match(communityCss, /\.insights-community\.community-is-unavailable \.community-auth-panel[\s\S]*?display:none/);
  assert.match(communityCss, /\.community-unavailable\s*\{/);
  assert.match(communityCss, /\.community-unavailable p\s*\{/);
});

test("article pages use refreshed community asset cache keys", () => {
  const directories = fs.readdirSync(root, { withFileTypes: true }).filter(entry => entry.isDirectory());
  const articlePages = directories
    .map(entry => path.join(root, entry.name, "index.html"))
    .filter(file => fs.existsSync(file))
    .map(file => ({ file, html: fs.readFileSync(file, "utf8") }))
    .filter(page => page.html.includes("/community.js?"));

  assert.ok(articlePages.length > 0, "at least one article page should load the community script");
  for (const page of articlePages) {
    assert.match(page.html, /community\.js\?v=20261221-inline-unavailable-1/, path.relative(root, page.file) + " must refresh community.js");
    assert.match(page.html, /community\.css\?v=20261221-inline-unavailable-1/, path.relative(root, page.file) + " must refresh community.css");
  }
});
