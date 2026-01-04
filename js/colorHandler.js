export function getBMIColor(category) {
    switch (category) {

        case "Niedowaga":
            return {
                color: "#1e90ff",      
                background: "#e6f3ff"
            };

        case "Prawidłowa waga":
            return {
                color: "#2ecc71",     
                background: "#e9f9f0"
            };

        case "Nadwaga":
            return {
                color: "#f1c40f",
                background: "#fff8e1"
            };

        case "Otyłość":
            return {
                color: "#e74c3c",
                background: "#fdecea"
            };

        default:
            return {
                color: "black",
                background: "transparent"
            };
    }
}
