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

window.addEventListener('load', function () {
  var w = document.documentElement.clientWidth, out = [];
  document.querySelectorAll('*').forEach(function (el) {
    if (el.scrollWidth > w + 1) {
      out.push(el.tagName + '.' + el.className + ' → ' + el.scrollWidth + 'px');
    }
  });
  alert('viewport: ' + w + 'px\n\n' + (out.length ? out.join('\n') : 'Nothing too wide'));
});

