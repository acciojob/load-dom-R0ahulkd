//your JS code here. If required.

document.addEventListener("DOMContentLoaded", () => {
	let para = document.createElement("p");
	para.textContent = "DOM load success";
	document.body.appendChild(para);
})