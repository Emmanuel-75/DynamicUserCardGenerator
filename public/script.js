const users = [
    {
        name : 'Emily Johnson',
        department : 'Engineering',
        avatar : './images/image1.jpeg',
        title : 'Sales Manager',
        email : 'emily.johnson@x.dummyjson.com',
    },{
        name : 'Michael Williams',
        department : 'Support',
        avatar : './images/image3.jpeg',
        title : 'Support Specialist',
        email : 'michael.williams@x.dummyjson.com',
    },{
        name : 'Elijah Stewart',
        department : 'Legal',
        avatar : './images/image4.jpeg',
        title : 'Business Analyst',
        email : 'elijah.stewart@x.dummyjson.com',
    },{
        name : 'James Davis',
        department : 'Support',
        avatar : './images/image7.jpeg',
        title : 'Research Analyst',
        email : 'james.davis@x.dummyjson.com',
    },{
        name : 'Emma Miller',
        department : 'Human Resources',
        avatar : './images/image2.jpeg',
        title : 'Quality Assurance Engineer',
        email : 'emma.miller@x.dummyjson.com',
    },{
        name : 'Olivia Wilson',
        department : 'Product Management',
        avatar : './images/image5.jpeg',
        title : 'Research Analyst',
        email : 'olivia.wilson@x.dummyjson.com',
    },{
        name : 'Alexandar Jones',
        department : 'Engineering',
        avatar : './images/image9.jpeg',
        title : 'Web Developer',
        email : 'alexander.jones@x.dummyjson.com',
    },{
        name : 'Ava Taylor',
        department : 'Marketing',
        avatar : './images/image11.avif',
        title : 'Chief Executive Officer',
        email : 'ava.taylor@x.dummyjson.com',
    },{
        name : 'Isabella Anderson',
        department : 'Marketing',
        avatar : './images/image10.avif',
        title : 'Chief Financial Officer',
        email : 'isabella.anderson@x.dummyjson.com',
    },{
        name : 'Abigail Rivera',
        department : 'Human Resources',
        avatar : './images/image12.avif',
        title : 'Business Analyst',
        email : 'abigail.rivera@x.dummyjson.com',
    },{
        name : 'Lily Lee',
        department : 'Product Management',
        avatar : './images/image6.jpeg',
        title : 'Quality Assurance Engineer',
        email : 'lily.lee@x.dummyjson.com',
    },{
        name : 'Jackson Evans',
        department : 'Legal',
        avatar : './images/image8.jpeg',
        title : 'Web Developer',
        email : 'jackson.evans@x.dummyjson.com',
    },
]

const userTemplate = document.querySelector('[data-user-template]');
const usersContainer = document.querySelector('.user-cards');
const searchInput = document.querySelector('[data-search]');
const buttonsContainer = document.querySelector('.button-div');

let filteredUsers = users.map(user => {
    const card = userTemplate.content.cloneNode(true).children[0];
    const profilePic = card.querySelector('[data-avatar]');
    const username = card.querySelector('[data-name]');
    const title = card.querySelector('[data-title]');

    profilePic.src = user.avatar;
    username.textContent = user.name;
    title.textContent = user.title;

    usersContainer.appendChild(card);

    return {
        ...user,
        element: card
    };
});

searchInput.addEventListener('input', e => {
    const value = e.target.value.toLowerCase();
    filteredUsers.forEach(user =>{
        const isVisible = user.name.toLowerCase().includes(value) || user.title.toLowerCase().includes(value);
        user.element.classList.toggle('hidden', !isVisible);
    })
})

buttonsContainer.addEventListener('click', e => {
    const filter = e.target.closest('.filterBtn');
    if (!filter) return;

    let cancelButton = filter.querySelector('.cancel');
    let btnText = filter.querySelector('.btnText');
    cancelButton.classList.toggle('hidden');
    let isSelected = !cancelButton.classList.contains('hidden')

    const activeBtns = Array.from(document.querySelectorAll('.filterBtn')).filter(
        btn => !btn.querySelector('.cancel').classList.contains('hidden')
    ).map(btn => btn.querySelector('.btnText').textContent.toLowerCase());

    if (activeBtns.length === 0){
        filteredUsers.forEach(user => {
            user.element.classList.remove('hidden');
        });
        return;
    }

    filteredUsers.forEach(user => {
        const match = activeBtns.includes(user.department.toLowerCase());
        user.element.classList.toggle('hidden', !match)
    });

    // if (isSelected){
    //     filteredUsers.forEach(user =>{
    //     const isVisible = btnText.textContent.toLowerCase() === user.department.toLowerCase();
    //     user.element.classList.toggle('hidden', !isVisible);
    // })}
    // else{
    //     filteredUsers.forEach(user =>{
    //         user.element.classList.remove('hidden');
    // })}
});