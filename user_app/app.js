// Your code
let counter = 0;

function draw() {
    MyNative.clear();
    MyNative.text("MyNative Cloud Build", 24, "#333333");
    MyNative.text("Count: " + counter, 40, "#007bff");
    
    MyNative.button("Increment (+)", "btn_add");
    MyNative.button("Decrement (-)", "btn_sub");
}

window.appEvents.btn_add = () => {
    counter++;
    MyNative.toast("Up!");
    draw();
};

window.appEvents.btn_sub = () => {
    counter--;
    draw();
};

draw();