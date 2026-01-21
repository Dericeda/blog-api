const blogId = document.getElementById("blogId");
const title = document.getElementById("title");
const body = document.getElementById("body");
const author = document.getElementById("author");
const msg = document.getElementById("msg");
const list = document.getElementById("list");

document.getElementById("create").onclick = async () => {
  const res = await fetch("/blogs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      body: body.value,
      author: author.value
    })
  });

  const data = await res.json();
  msg.textContent = data.error || "Created";
  load();
};

document.getElementById("update").onclick = async () => {
  const res = await fetch(`/blogs/${blogId.value}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      body: body.value,
      author: author.value
    })
  });

  const data = await res.json();
  msg.textContent = data.error || "Updated";
  load();
};

document.getElementById("remove").onclick = async () => {
  const res = await fetch(`/blogs/${blogId.value}`, {
    method: "DELETE"
  });

  const data = await res.json();
  msg.textContent = data.error || "Deleted";
  load();
};

async function load() {
  const res = await fetch("/blogs");
  const data = await res.json();
  list.innerHTML = data.map(b => `
    <div>
      <b>${b.title}</b>
      <p>${b.body}</p>
      <small>${b._id}</small>
    </div>
  `).join("");
}

load();
