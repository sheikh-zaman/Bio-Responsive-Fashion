document.addEventListener('DOMContentLoaded', function() {
    
    // --- Clothing Response Simulator ---
    const tempRange = document.getElementById('tempRange');
    const fabricVisualizer = document.getElementById('fabric-visualizer');
    const fabricStateText = fabricVisualizer.querySelector('.fabric-state');

    function updateFabricDemo(value) {
        // Value 0-100. 0 = Cold (Blue), 50 = Neutral, 100 = Hot (Red)
        let color;
        let text;
        
        if (value < 40) {
            // Cooling mode
            const intensity = (40 - value) / 40; // 0 to 1
            color = `rgba(33, 150, 243, ${0.2 + intensity * 0.8})`; // #2196F3
            text = "Active Warming & Insulation";
            fabricVisualizer.style.backgroundColor = color;
        } else if (value > 60) {
            // Warming mode
            const intensity = (value - 60) / 40; // 0 to 1
            color = `rgba(255, 82, 82, ${0.2 + intensity * 0.8})`; // #FF5252
            text = "Active Cooling & Breathability";
            fabricVisualizer.style.backgroundColor = color;
        } else {
            // Neutral
            fabricVisualizer.style.backgroundColor = '#eceff1';
            text = "Neutral State";
        }
        
        fabricStateText.textContent = text;
    }

    tempRange.addEventListener('input', (e) => updateFabricDemo(e.target.value));


    // --- Environmental Adaptation Visualizer ---
    const envTempSlider = document.getElementById('env-temp');
    const envHumidSlider = document.getElementById('env-humid');
    const envTempVal = document.getElementById('env-temp-val');
    const envHumidVal = document.getElementById('env-humid-val');
    
    const fabricBreath = document.getElementById('fabric-breath');
    const fabricInsul = document.getElementById('fabric-insul');
    const poreStatus = document.getElementById('pore-status');
    const fabricMesh = document.querySelector('.fabric-mesh');

    function updateAdaptation() {
        const temp = parseInt(envTempSlider.value);
        const humid = parseInt(envHumidSlider.value);

        envTempVal.textContent = `${temp}°C`;
        envHumidVal.textContent = `${humid}%`;

        // Logic: 
        // High temp -> High breathability, Low insulation, Open pores
        // Low temp -> Low breathability, High insulation, Closed pores
        // High humidity -> Increases breathability need

        let breathability = "Normal";
        let insulation = "Medium";
        let pores = "Closed";
        let meshScale = 1;
        let meshOpacity = 0.5;

        // Simple simulation logic
        if (temp > 28 || (temp > 22 && humid > 70)) {
            breathability = "High";
            insulation = "Low";
            pores = "Fully Open";
            fabricBreath.className = "badge bg-success rounded-pill";
            fabricInsul.className = "badge bg-info rounded-pill";
            meshScale = 1.5; // Pores open
            meshOpacity = 0.2; // Thinner material
        } else if (temp < 15) {
            breathability = "Low";
            insulation = "High";
            pores = "Tightly Closed";
            fabricBreath.className = "badge bg-secondary rounded-pill";
            fabricInsul.className = "badge bg-warning rounded-pill"; // Warning color for heat retention
            meshScale = 0.8; // Pores closed
            meshOpacity = 0.9; // Thicker material
        } else {
            breathability = "Normal";
            insulation = "Medium";
            pores = "Adaptive";
            fabricBreath.className = "badge bg-primary rounded-pill";
            fabricInsul.className = "badge bg-primary rounded-pill";
            meshScale = 1;
            meshOpacity = 0.5;
        }

        fabricBreath.textContent = breathability;
        fabricInsul.textContent = insulation;
        poreStatus.textContent = pores;

        // Visual update
        fabricMesh.style.transform = `scale(${meshScale})`;
        fabricMesh.style.opacity = meshOpacity;
        
        // Change mesh color based on temp
        if(temp > 28) {
             fabricMesh.style.borderColor = "#2196F3"; // Cooling
        } else if (temp < 15) {
             fabricMesh.style.borderColor = "#FF5252"; // Warming
        } else {
             fabricMesh.style.borderColor = "#37474F"; // Neutral
        }
    }

    envTempSlider.addEventListener('input', updateAdaptation);
    envHumidSlider.addEventListener('input', updateAdaptation);

    // Initialize
    updateAdaptation();
});
