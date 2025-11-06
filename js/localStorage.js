const USERNAME_KEY = "username"
const saveUsername = localStorage.getItem(USERNAME_KEY);
const getUsername = localStorage.getItem(USERNAME_KEY.Value);
const nickname = document.getElementById('nickname');

if( getUsername == null && saveUsername == null){
    nickname.innerText = 'stranger';
} else {
    nickname.innerText = `${saveUsername}`;
}

