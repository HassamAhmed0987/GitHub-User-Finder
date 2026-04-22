const inp = document.querySelector('.search-inp')
const searchBtn = document.querySelector('.search-btn')
const profileCard = document.querySelector('.profile-card')
const profilePic = document.querySelector('.profile-img')
const username = document.querySelector('.username')
const bio = document.querySelector('.bio')
const followers = document.querySelector('.followers')
const following = document.querySelector('.following')
const repos = document.querySelector('.repos')
const linkBtn = document.querySelector('.link')
const Status = document.querySelector('.status-text')



async function getGitHubUser() {
    let user = inp.value.trim()
    Status.textContent = 'Loading user .....'

    if (user === "") {
        Status.textContent = 'Enter a user name!'
        profileCard.style.display = 'none'
        return
    }
    

    try {
        Status.textContent = 'Loading user .....'
        profileCard.style.display = 'none'


        const response = await fetch(`https://api.github.com/users/${user}`)

        if (!response.ok) {
            throw new Error("Source could not found!")
        }

        const data = await response.json()

        console.log(data);


        profilePic.src = data.avatar_url

        username.textContent = data.login
        if(data.bio === null){
            bio.textContent = 'No bio'
        }else{

            bio.textContent = data.bio
        }


        followers.textContent = data.followers
        following.textContent = data.following

        repos.textContent = data.public_repos

        linkBtn.href = data.html_url

        profileCard.style.display = 'flex'
        Status.textContent = 'User successfully loaded!'


    } catch (error) {
        Status.textContent = error.message
        profileCard.style.display = 'none'
        console.log(error);
    }



}
inp.addEventListener('keypress', function (event) {
    if(event.key === "Enter"){
        getGitHubUser
    }
})
searchBtn.addEventListener('click', getGitHubUser)
getGitHubUser