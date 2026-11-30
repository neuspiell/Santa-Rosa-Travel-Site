const navHam = document.getElementById('navham');
const navButtons = document.getElementById('navbuttons');

navHam.addEventListener('click', () => {
    navButtons.classList.toggle('active');
});


// ITINERARY BUILDER

const destinationSelect = document.getElementById('destination-select');
const timeSelect = document.getElementById('time-select');
const addDestination = document.getElementById('add-destination');
const itineraryList = document.getElementById('itinerary-list');
const clearItinerary = document.getElementById('clear-itinerary');

let itinerary = [];

addDestination.addEventListener('click', () => {
    const destination = destinationSelect.value;
    const time = timeSelect.value;

    if (destination === '') {
        alert('Please choose a destination first!');
        return;
    }

    itinerary.push({
        destination: destination,
        time: time
    });

    displayItinerary();
});

function displayItinerary() {
    itineraryList.innerHTML = '';

    if (itinerary.length === 0) {
        itineraryList.innerHTML =
            '<p class="empty-itinerary">Your itinerary is empty. Add a destination to begin!</p>';
        return;
    }

    const timeSlots = ['Morning', 'Afternoon', 'Evening'];

    timeSlots.forEach(time => {
        const heading = document.createElement('h4');
        heading.textContent = time;
        itineraryList.appendChild(heading);

        itinerary.forEach((item, index) => {
            if (item.time === time) {
                const entry = document.createElement('div');
                entry.className = 'itinerary-entry';

                const name = document.createElement('span');
                name.textContent = item.destination;

                const removeButton = document.createElement('button');
                removeButton.textContent = 'Remove';

                removeButton.addEventListener('click', () => {
                    itinerary.splice(index, 1);
                    displayItinerary();
                });

                entry.appendChild(name);
                entry.appendChild(removeButton);
                itineraryList.appendChild(entry);
            }
        });
    });
}

clearItinerary.addEventListener('click', () => {
    itinerary = [];
    displayItinerary();
});


// BUDGET ESTIMATOR

const budgetInputs = [
    document.getElementById('transport-cost'),
    document.getElementById('food-cost'),
    document.getElementById('entrance-cost'),
    document.getElementById('other-cost')
];

const travelerCount = document.getElementById('traveler-count');
const totalBudget = document.getElementById('total-budget');
const perPersonBudget = document.getElementById('per-person-budget');

function calculateBudget() {
    let total = 0;

    budgetInputs.forEach(input => {
        const amount = Number(input.value);
        total += Math.max(0, amount);
    });

    const travelers = Math.max(1, Number(travelerCount.value) || 1);
    const perPerson = total / travelers;

    totalBudget.textContent = '₱' + total.toFixed(2);
    perPersonBudget.textContent = '₱' + perPerson.toFixed(2);
}

budgetInputs.forEach(input => {
    input.addEventListener('input', calculateBudget);
});

travelerCount.addEventListener('input', calculateBudget);

// Calculate the initial budget
calculateBudget();
