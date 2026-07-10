function switchtab(idTab, btnDiklik){
    const allTab = document.querySelectorAll('.tab');
    allTab.forEach(tab => tab.classList.remove('active'));

    const allContent = document.querySelectorAll('.tab-content');
    allContent.forEach(content =>  content.classList.remove('active'));

    document.getElementById(idTab).classList.add('active');

    btnDiklik.classList.add('active');
}