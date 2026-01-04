export function setupTooltips() {

    let tooltip = document.getElementById("tooltip-box");

    if (!tooltip) {
        tooltip = document.createElement("div");
        tooltip.id = "tooltip-box";
        document.body.appendChild(tooltip);
    }

    document.querySelectorAll(".tooltip-target").forEach(el => {

        el.addEventListener("mouseenter", () => {
            tooltip.style.display = "block";
            tooltip.textContent = el.dataset.tooltip;
        });

        el.addEventListener("mousemove", e => {
            tooltip.style.left = e.pageX + 12 + "px";
            tooltip.style.top = e.pageY + 12 + "px";
        });

        el.addEventListener("mouseleave", () => {
            tooltip.style.display = "none";
        });
    });
}
