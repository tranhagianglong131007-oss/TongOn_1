let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;

function renderSongs(data = songs) {
    let tbody = document.getElementById("songTable");
    let html = "";

    for (let i = 0; i < data.length; i++) {
        html += `
            <tr>
                <td>${data[i].id}</td>
                <td>${data[i].title}</td>
                <td>${data[i].artist}</td>
                <td>
                    <button onclick="editSong(${data[i].id})">Sửa</button>
                    <button onclick="deleteSong(${data[i].id})">Xóa</button>
                </td>
            </tr>
        `;
    }

    tbody.innerHTML = html;
}

function addSubmit (){
    let title = titleInput.value.trim();
    let artist = artistInput.value.trim();

    if (!title || !artist){
        alert("Nhap thong tin day du");
        return;
    }

    let id;
    if (song.length == 0){
        id = 1;
    } else {
        id = song[song.length - 1].id + 1;
    }

    let newSong = {
        id: id,
        title,
        artist
    }

    song.push(newSong);

    localStorage.setItem("songs", JSON.stringify(song));

    renderSongs(); 
}

function deleteSong(id) {
    let index = songs.findIndex(song => song.id === id);

    let confirmDelete = confirm("Bạn có chắc muốn xóa nhạc không?");
    if (confirmDelete) {
        songs.splice(index, 1);

        localStorage.setItem("songs", JSON.stringify(songs));

        renderSongs();

        alert("Xóa nhạc thành công!");
    }
}

function editSong(id) {
    let song = songs.find(s => s.id === id);

    document.getElementById("title").value = song.title;
    document.getElementById("artist").value = song.artist;

    editId = id;

    document.getElementById("submitBtn").innerText = "Cập nhật";
    document.getElementById("formTitle").innerText = "✏️ Sửa bài hát";
}

function searchSong() {
    let keyword = document.getElementById("search").value.toLowerCase();

    let filtered = songs.filter(song =>
        song.title.toLowerCase().includes(keyword)
    );

    renderSongs(filtered);
}

renderSongs();