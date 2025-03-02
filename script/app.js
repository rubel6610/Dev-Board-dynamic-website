function bodycolorchange() {
    const colors = ['#FF5733', '#33FF57', '#3357FF', '#F0E130', '#D413E3', '#FF6347', '#FFD700', '#800080', '#00FFFF', '#dddddd',];

    const randomColors = colors[Math.floor(Math.random() * colors.length)]



    document.body.style.backgroundColor = randomColors;
}

// handling Today date 
const today = new Date();
const day = today.getDay();
const date = today.getDate();
const month = today.getMonth();
const year = today.getFullYear();
const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dayName = dayNames[day]
document.getElementById('day').innerHTML = dayName;

const monthNames = ["Jan", "Feb", "Mar", "April", "May", "June", "Aug", "Sep", "Oct", "Nov", "Dec"]
const monthName = monthNames[month]
const fullDate = monthName + ' ' + date + ' ' + year;


document.getElementById("today-date").innerHTML = fullDate;


// handling with complete btn

const completeBtns = document.querySelectorAll('.complete-btn');


for (let completeBtn of completeBtns) {
    document.getElementById('assign-task').innerText = parseInt(completeBtns.length);


    completeBtn.addEventListener('click', function (e) {

        e.preventDefault();

        let assigntask = document.getElementById('assign-task');
        let assigntaskNum = parseInt(assigntask.innerText);
        let totalTask = parseInt(document.getElementById("total-task").innerText);

        if (assigntaskNum > 0) {
            alert("Board Submitted Successfully")
            let defaulttask = completeBtns.length;
            defaulttask = assigntaskNum - 1;
            assigntask.innerText = defaulttask;
            let changedTotalTask = totalTask + 1;
            document.getElementById("total-task").innerText = changedTotalTask;
            e.target.disabled = true;
            e.target.style.backgroundColor = "gray";
            if(defaulttask === 0){
                alert('Congrats! You have completed all the current task')
            }
            // activity control
            let time = new Date();
            let hours = time.getHours();
            let minutes = time.getMinutes();
            let seconds = time.getSeconds();

            let periods = hours >= 12 ? "PM" : "AM";
            if (hours > 12) {
                hours = hours - 12;
            } else if (hours === 0) {
                hours = 12;
            }

            if (minutes < 10) {
                minutes = "0" + minutes;
            }
            if (seconds < 10) {
                seconds = "0" + seconds;
            }

            let timeStrings = hours + " : " + minutes + " : " + seconds + "  " + periods;
            let activityContainer = document.getElementById("history");
            let card = e.target.parentNode.parentNode.parentNode;
            let title = card.querySelector(".title").innerText;
            let div = document.createElement("div");
            div.innerHTML = `
               <p class="p-2 mb-2 bg-light-sky rounded-md text-sm">You have completed the task <strong>${title}</strong> at ${timeStrings}
                     </p>  `;
            activityContainer.appendChild(div);
            const clearHistory = document.getElementById('clear-history');
            clearHistory.addEventListener('click', function (e) {
                e.preventDefault();
                div.remove();
            })

        }

    })

}

function goblogpage() {
    window.location.href = './blog.html'
}




