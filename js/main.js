
// 1
function createElemWithText(elemType = "p", text = "", className){
    const myElem = document.createElement(elemType);
    myElem.textContent = text
    if (className){
         myElem.classList.add(className);
    }
    return myElem;
}


// 10
const  getUsers = async() => {
    let users;

    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
        
        if (!response.ok){
            throw new Error("Failed to fetch users")
        }

        users = await response.json();

    }
    
    catch(error){
        console.error("Error fetching users:", error);
        throw error
    }
        
        return users
    
}

// 2

function createSelectOptions(users){
    if (!users) return;

    const optionElements = [];

    for (const user of users){
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        optionElements.push(option);
    }
    return (optionElements);
}

// 3


//function
function toggleCommentSection(postId){
    
    const section = document.querySelector(`section[data-post-id="${postId}"]`);
        if(!postId) return;
        if (!section) return null;

        section.classList.toggle("hide");

        return section
    }
    
// 4

function toggleCommentButton(postId){
    const button = document.querySelector(`button[data-post-id="${postId}"]`);
        if (!postId) return;
        if (!button) return null;
        //if text content = show comments, switch textcontent to 'hide comments'
        
        //if  content is 'hide comments' swith to show
        button.textContent = button.textContent === "Show Comments"? button.textContent = "Hide Comments" : button.textContent = "Show Comments";
        //return  element 
        return button;

}

// 5

function deleteChildElements (parentElement){
    if (!parentElement?.tagName) return;
    let child = parentElement.lastElementChild;
    
    while (child){
        parentElement.removeChild(child);
        child = parentElement.lastElementChild;
    }
    
    return parentElement;
}

// 6

function addButtonListeners() {
    
    const main = document.querySelector('main')
    const buttons = main.querySelectorAll('button');

    buttons.forEach((button) => {
        const postId = button.dataset.postId;
            if (!postId) {return;}
            else{
                button.addEventListener("click", function (e) {toggleComments(e, postId)}, false);
            }

    })
    return buttons;
}

// 7

function removeButtonListeners() {
    
    const main = document.querySelector('main');
    const buttons = main.querySelectorAll('button');

    buttons.forEach((button) => {
        const postId = button.dataset.postId;
            if (!postId) {return;}
            else{
                button.removeEventListener("click", function (e) {toggleComments(e, postId)}, true);
            }
            })
    return buttons
    }
    
    
// 8

const getcomments = async() => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/comments`);
            
        const comments = await response.json();
        return comments;
}


function createComments (comments) {
     
    const fragment = document.createDocumentFragment();

    if (!comments) return;
    
    for (const comment of comments){
        

        const article = document.createElement('article')
        const h3 = createElemWithText('h3', comment.name);
        const paragraph = createElemWithText('p', comment.body);
        const paragraphTwo = createElemWithText('p', `From: ${comment.email}`);

        article.append(h3, paragraph, paragraphTwo);
        fragment.append(article);
        }

        
        
        return fragment;
    
    }

    // 9

function populateSelectMenu(users) {
    if (!users) return;

    const selectMenu = document.querySelector("#selectMenu");
    const options = createSelectOptions(users);

    selectMenu.append(...options);

    return selectMenu;
}


//11

const  getUserPosts = async(userId) => {
    let userPosts;
    if (!userId) return;

    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        
        if (!response.ok){
            throw new Error("Failed to fetch posts")
        }

        userPosts = await response.json();

    }
    
    catch(error){
        console.error("Error fetching posts:", error);
        throw error
    }
        
        return userPosts
    
}

// 12

const getUser = async(userId) => {
    let user;
    if (!userId) return;

    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        
        if (!response.ok){
            throw new Error("Failed to fetch user")
        }

        user = await response.json();

    }
    
    catch(error){
        console.error("Error fetching user:", error);
        throw error
    }
        
        return user;
    
}

//13

const getPostComments = async(postId) => {
    let postComments;
    if (!postId) return;

    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        
        if (!response.ok){
            throw new Error("Failed to fetch post comments")
        }

        postComments = await response.json();

    }
    
    catch(error){
        console.error("Error fetching post comments:", error);
        throw error
    }
        
        return postComments;
}

// 14

const displayComments = async(postId) =>{
    if(!postId) return;
    const section = document.createElement("section");
    section.dataset.postId = postId
    section.classList.add("comments");
    section.classList.add("hide");

    const comments = await getPostComments(postId);
    const fragment = createComments(comments);

    section.append(fragment);

    return section;
}

// 15

const  getPosts = async() => {
    let posts;

    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
        
        if (!response.ok){
            throw new Error("Failed to fetch post")
        }

        posts = await response.json();

    }
    
    catch(error){
        console.error("Error fetching post:", error);
        throw error
    }
        
        return posts
}
    
const createPosts = async(posts) =>{
    if (!posts) return;

    const fragment = document.createDocumentFragment();

    for (const post of posts){
        const article = document.createElement("article");
        const h2 = createElemWithText("h2", post.title);
        const p = createElemWithText("p", post.body);
        const p2 =  createElemWithText("p", `Post ID: ${post.id}` );
        const author = await getUser(post.userId);
        const p3 = createElemWithText("p", `Author: ${author.name} with ${author.company.name}`);
        const p4 = createElemWithText("p", `${author.company.catchPhrase}`);
        const button = createElemWithText("button", "Show Comments");
        button.dataset.postId= post.id;
        
        article.append(h2, p, p2, p3, p4, button,);
        
        const section = await displayComments(post.id);

        article.append(section);
        fragment.append(article);
    }
    return fragment;
}

//16

const displayPosts = async(posts) => {
    const main = document.querySelector("main");
    const element = !posts? document.querySelector(".default-text"): await createPosts(posts);
    main.append(element)
    return element;
}

//17

function toggleComments(e, postId){
    if (!postId) {return;}
  
    e.target.listener = true;
    
    const section = toggleCommentSection(postId);
    const button = toggleCommentButton(postId);

    return [section, button]

}

// 18

const refreshPosts = async(posts) =>{
    if (!posts) return;

    const removeButtons = removeButtonListeners();
    const main = deleteChildElements(document.querySelector("main"));
    const fragment = await displayPosts(posts);
    const addButtons = addButtonListeners();

    return [removeButtons, main, fragment, addButtons];
}

// 19

const selectMenuChangeEventHandler = async (event) => {
    if (!event) return;

    const selectMenu = document.querySelector("#selectMenu");
    if (selectMenu) selectMenu.disabled = true;

    const userId = Number(event.target?.value) || 1;

    const posts = await getUserPosts(userId);
    const refreshPostsArray = await refreshPosts(posts);

    if (selectMenu) selectMenu.disabled = false;

    return [userId, posts, refreshPostsArray];
};


//20

const initPage = async() => {
    const users = await getUsers();
    const select = populateSelectMenu(users);

    select.addEventListener("change", selectMenuChangeEventHandler);

    return [users, select];
}

async function initApp(){
    const page = await initPage();
}



document.addEventListener("DOMContentLoaded", initApp);
