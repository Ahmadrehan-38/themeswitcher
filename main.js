 let isDarkMode = false;

    function toggleTheme() {

        isDarkMode = !isDarkMode;

        // Ternary Operator
        document.body.className = isDarkMode ? "dark" : "light";

        // Ternary Operator
        document.getElementById("status").textContent =
            isDarkMode
                ? "Dark Theme Enabled"
                : "Light Theme Enabled";
    }