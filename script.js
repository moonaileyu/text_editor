const toolbar = document.getElementById("toolbar");
const editor = document.getElementById("editor");

toolbar.addEventListener("click", function (event) {
    const action = event.target.dataset.action;

    if (action === "bold") {
        if (editor.style.fontWeight === "bold") {
            editor.style.fontWeight = "normal";
        } else {
            editor.style.fontWeight = "bold";
        }
    }

    if (action === "italic") {
        if (editor.style.fontStyle === "italic") {
            editor.style.fontStyle = "normal";
        } else {
            editor.style.fontStyle = "italic";
        }
    }

    if (action === "underline") {
        if (editor.style.textDecoration === "underline") {
            editor.style.textDecoration = "none";
        } else {
            editor.style.textDecoration = "underline";
        }
    }

    if (action === "upper") {
        editor.style.textTransform = "uppercase";
    }

    if (action === "lower") {
        editor.style.textTransform = "lowercase";
    }
});

toolbar.addEventListener("change", function (event) {
    if (event.target.id === "fontSelect") {
        editor.style.fontFamily = event.target.value;
    }

    if (event.target.id === "sizeSelect") {
        editor.style.fontSize = event.target.value + "px";
    }

    if (event.target.id === "colorPicker") {
        editor.style.color = event.target.value;
    }
});