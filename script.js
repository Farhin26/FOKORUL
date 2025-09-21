const userProfile = {
    name: 'FOKORUL',
    classSchool: ' Class: 12 | School: JNV',
    role: '~ Carder~',
    skills: '• IGCC | FBCC | SHOPIFY •',
    telegramLink: 'https://t.me/Sohani_69',
    bitcoinLink: ''
};

document.getElementById('name').innerText = userProfile.name;
document.getElementById('class-school').innerText = userProfile.classSchool;
document.getElementById('role').innerText = userProfile.role;
document.getElementById('skills').innerText = userProfile.skills;
document.getElementById('telegram-link').href = userProfile.telegramLink;
document.getElementById('bitcoin-link').href = userProfile.bitcoinLink;