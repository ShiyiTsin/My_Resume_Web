function loadSkillsData(langData) {
    const frontEndList = document.getElementById('Front_End_Skill_list');
    if (frontEndList && langData.Front_End_Skill_list) {
        frontEndList.innerHTML = '';
        langData.Front_End_Skill_list.forEach(skill => {
            const li = document.createElement('li');
            li.textContent = skill;
            frontEndList.appendChild(li);
        });
    }

    const backEndList = document.getElementById('Back_End_Skill_list');
    if (backEndList && langData.Back_End_Skill_list) {
        backEndList.innerHTML = '';
        langData.Back_End_Skill_list.forEach(skill => {
            const li = document.createElement('li');
            li.textContent = skill;
            backEndList.appendChild(li);
        });
    }

    updateElementText('Skill', langData.Skill);
    updateElementText('Front_End_Skill_title', langData.Front_End_Skill_title);
    updateElementText('Back_End_Skill_title', langData.Back_End_Skill_title);
}

function changeLanguage(lang) {
    fetch('json文件路径.json')
        .then(response => response.json())
        .then(data => {
            loadSkillsData(data);
        })
        .catch(error => console.error('Error loading language data:', error));
}