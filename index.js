const search = document.getElementById("search");
const jobContainer = document.querySelector(".box");
const ra = document.getElementById("ra")
const numDisplay = document.getElementById("num"); 
const range = document.getElementById("range")
const rangeValue = document.getElementById("num")
// const year = document.getElementById("dropdown-label")
const yearValue = document.getElementById("yearValue")
let jobs = [];

async function loadJobs() {
    try {
        const res = await fetch("./MOCK_DATA.json");
        jobs = await res.json();
      displayJobs(jobs)
      console.log(jobs)
     
       
    } catch (err) {
        console.log(err);
    }
   
}

function displayJobs(filteredJobs) {
    jobContainer.innerHTML = "";
    filteredJobs.forEach(job => {
        let box = document.getElementById("box")
        box.innerHTML=""
        const div = document.createElement("div");
        div.classList.add("job");
        div.innerHTML = `
 <div class="flex flex-col space-y-8" id="box">
    <div class="flex flex-col w-1/2 h-auto rounded-xl border border-black p-4 mb-6">
        <div class="border-gray-200 bg-gray-100 rounded-lg p-2 text-center mb-4">
            ${job.office_type}
        </div>
        <div class="mt-0 flex justify-between items-center mb-4">
            <div class="m-2 flex flex-col text-2xl font-bold" id="job">
                ${job.job_title}
                <div class="m-2 flex flex-col text-xl font-semibold">
                   ${job.education_level}| ${job.place}
                </div>
            </div>
            <div>
                <i class="fa-solid fa-share m-2"></i>
            </div>
        </div>
        <div class="flex flex-wrap gap-4 justify-start mb-4">
            ${job.programming_languages.map(lang => `<div class="border-gray-100 bg-gray-100 p-2 rounded-full text-xl">${lang}</div>`).join('')}
        </div>
        <div class="flex justify-between m-2 border-t pt-4">
            <div class="flex flex-col font-semibold text-lg p-2 border-r border-gray-300">
                Job Offer
                <div class="font-bold text-xl">${job.salary}</div>
            </div>
            <div class="font-semibold p-2 border-r border-gray-300">
                Start Date
                <div class="font-bold text-xl">${job.start_date}</div>
            </div>
            <div class="font-semibold p-2 border-r border-gray-300">
                #Openings
                <div class="font-bold text-xl">${job.openings}</div>
            </div>
            <div class="font-semibold p-2">
                Experience
                <div class="font-bold text-xl">${job.years_experience} Years</div>
            </div>
        </div>
        <div class="flex justify-between m-6 mt-5">
            <div class="text-blue-600 font-medium">
                <div>${job.certifications}</div>
                <div>${job.education_level}</div>
            </div>
            <div class="flex gap-4">
                <button class="px-4 py-2 bg-white text-black rounded border-2 border-black"><a href="https://cuvette.tech/">View Details</a></button>
                <button class="px-4 py-2 bg-blue-600 text-white rounded"><a href="https://cuvette.tech/">Apply Now</a></button>
            </div>
        </div>
    </div>
</div>
`;

        jobContainer.appendChild(div);
    });
}

search.addEventListener("input", () => {
    const query = search.value.toLowerCase();
    const filteredJobs = jobs.filter(job => job.job_title.toLowerCase().includes(query));
    displayJobs(filteredJobs);
});

ra.addEventListener("click",()=>{
    const remote = document.getElementById("remote")
   
    if(remote.checked){
        const filteredJobs = jobs.filter(job => job.office_type === "Remote")
        displayJobs(filteredJobs)
    }
    const onsite = document.getElementById("inOffice")
 if(onsite.checked ){
        const filteredJobs = jobs.filter(job => job.office_type === "In-Office")
        displayJobs(filteredJobs)
    }
    const Both = document.getElementById("Both")
 if(Both.checked ){
        
    loadJobs() 
    }

})

range.addEventListener("input",()=>{
   try {
    const rangeValue = range.value;
    const filteredJobs = jobs.filter(job => job.salary >= rangeValue);
    displayJobs(filteredJobs);
    console.log(filteredJobs)
   } catch (error) {
    console.log(error)
   }

})


const year = document.getElementById("dropdown"); // Correct element selection

year.addEventListener("change", () => {
    try {
        const yearValue = parseInt(year.value, 10); // Convert value to number
        console.log("Selected Year:", yearValue);

        if (isNaN(yearValue)) {
            console.log("Invalid year value selected");
            return;
        }

        const filteredJobs = jobs.filter(job => job.years_experience === yearValue);
        displayJobs(filteredJobs); // Ensure this function exists

        console.log("Filtered Jobs:", filteredJobs);
    } catch (error) {
        console.error("Error:", error);
    }
});





loadJobs();