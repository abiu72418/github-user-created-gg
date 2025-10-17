document.getElementById('github-user-ghusr-5f6c9').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const token = document.getElementById('token').value;
    const url = `https://api.github.com/users/${username}${token ? '?token=' + token : ''}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            const createdAt = new Date(data.created_at);
            document.getElementById('github-created-at').textContent = createdAt.toISOString().split('T')[0];
        })
        .catch(error => {
            document.getElementById('github-created-at').textContent = 'Error fetching data';
            console.error('There was a problem with the fetch operation:', error);
        });
});