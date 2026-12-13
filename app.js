const $ = (id) => document.getElementById(id);
const read = (id) => $(id).value.trim();
const json = (obj) => JSON.stringify(obj, null, 2);
const allowed = (id) => /^[a-zA-Z0-9._-]+$/.test(id);
function request(path, body) {
  const data = json(body).replaceAll("'", "'\\''");
  return `curl -fsS https://api.modbapi.com/v1/${path} \\\n  -H "Authorization: Bearer ${"${MODB_API_KEY:?Set MODB_API_KEY}"}" \\\n  -H 'Content-Type: application/json' \\\n  --data-raw '${data}'`;
}

function build() {
  if (!read("subject")) throw Error("请输入画面主体");
  const lights = read("exp").startsWith("只")
    ? [read("light")]
    : [...$("light").options].map((o) => o.value);
  return lights
    .map((light, i) => {
      const prompt = [read("subject"), light, read("layout"), read("extra")]
        .filter(Boolean)
        .join("，");
      return (
        `# 方案 ${i + 1} · ${light}\n` +
        request("images/generations", { model: read("model"), prompt, n: 1 })
      );
    })
    .join("\n\n");
}

function refresh() {
  $("copy").textContent = "复制结果";
  try {
    $("result").textContent = build();
    $("copy").disabled = $("save").disabled = false;
  } catch (e) {
    $("result").textContent = e.message;
    $("copy").disabled = $("save").disabled = true;
  }
}
$("settings").addEventListener("input", refresh);
$("settings").onsubmit = (e) => e.preventDefault();
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("result").textContent);
    $("copy").textContent = "已复制";
  } catch {
    $("copy").textContent = "请手动选中复制";
  }
};
$("save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([$("result").textContent], { type: "text/plain" }));
  a.download =
    location.pathname.split("/").filter(Boolean).at(-1)?.replace("index.html", "recipe") + ".txt" ||
    "recipe.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
refresh();
