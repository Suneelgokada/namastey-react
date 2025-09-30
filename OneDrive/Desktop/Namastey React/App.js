const parent=React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child1"},
        [React.createElement("h1",{id: "heading"},"I am h1 heading inside div"),
        React.createElement("h2",{id:"heading"},"I am h2 heading inside div"),
        React.createElement("h3",{id:"heading"},"I am h3 heading inside div"),]
    ),

    React.createElement("div",{id:"child2"},
        [React.createElement("h1",{id: "heading"},"I am h1 heading inside div"),
        React.createElement("h2",{id:"heading"},"I am h2 heading inside div"),]));                     

    const root=ReactDOM.createRoot(document.getElementById("root"));
    root.render(parent);
    console.log(parent);
