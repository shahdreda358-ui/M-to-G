
const loveText = document.getElementById("loveText");
const nextBtn = document.getElementById("nextBtn");

const text = `  عايزك تعرفي انك اجمل واحلي بنت في الدنيا واطيب واحن بنت في الدنيا ، وعشان كدة قلبي اختارك انتي❤️❤️❤️❤️`
const words = text.trim().split(/\s+/);

let index = 0;

function typeWord() {

    if (index < words.length) {

        loveText.textContent += words[index] + " ";

        index++;

        setTimeout(typeWord, 250);

    } else {

        nextBtn.style.display = "block";

    }
}

typeWord();


nextBtn.addEventListener("click", function () {

    window.location.href = "Photo.html";

});