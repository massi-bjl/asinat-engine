const MyNative = {
    dispatch: (cmd, data = {}) => {
        if (window.AndroidBridge) {
            window.AndroidBridge.handleMessage(JSON.stringify({ cmd, data }));
        } else {
            console.log("Simulated Native Call:", cmd, data);
        }
    },

    clear: () => MyNative.dispatch('CLEAR'),
    
    text: (str, size=18, color="#000000") => 
        MyNative.dispatch('TEXT', { str, size, color }),
        
    button: (label, id) => 
        MyNative.dispatch('BUTTON', { label, id }),
        
    toast: (msg) => 
        MyNative.dispatch('TOAST', { msg })
};

// Event Listener for Java callbacks
window.NativeEvents = {
    emit: (id) => {
        if (window.appEvents && window.appEvents[id]) window.appEvents[id]();
    }
};
window.appEvents = {};