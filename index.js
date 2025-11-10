function search() {
    var srch = document.getElementById("srch")
    srch.style.zIndex = "10"
    srch.style.position = "fixed"
}

function closesrch() {
    var srch = document.getElementById("srch")
    srch.style.zIndex = "-1"
    srch.style.position = "absolute"
}

function bar() {
    var bar = document.getElementById("bar")
    bar.style.zIndex = "20"
    bar.style.width = "200%"
    bar.style.height = "100%"
    bar.style.right = "0"
    bar.style.top = "0"
    bar.style.position = "fixed"

}

function xmark() {
    var bar = document.getElementById("bar")
    bar.style.right = "-1000px"
    bar.style.width = "400%"
    bar.style.zIndex = "-1"
}


document.querySelectorAll(".plus").forEach((icon) => {
    icon.style.transition = "transform 0.3s ease";
    icon.style.transformOrigin = "center";

    icon.addEventListener("click", (e) => {
        var btn = e.currentTarget;
        var list = btn.closest(".parent").querySelector(".list");

        var isOpen = list.classList.toggle("open");

        if (isOpen) {
            var bar=document.getElementById("bar")
            icon.style.color="#BFF747"
            btn.style.transform = "rotate(45deg)";
            list.querySelectorAll("a").forEach(a => a.style.display = "block");
            list.querySelectorAll(".l").forEach(li => {
                li.style.height = "40px";
                li.style.borderBottom = "1px solid rgb(137,137,137)";
            });
        } else {
            icon.style.color="white"
            btn.style.transform = "rotate(0deg)";
            list.querySelectorAll("a").forEach(a => a.style.display = "none");
            list.querySelectorAll(".l").forEach(li => {
                li.style.height = "0";
                li.style.borderBottom = "none";
            });
        }
    });
});