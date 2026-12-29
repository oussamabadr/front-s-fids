(window.___firstFidsScriptRun) ||

  (function () {
    'use strict'
    window.___firstFidsScriptRun = true;

    const cssStyleSheet = new CSSStyleSheet()

    cssStyleSheet.replaceSync(
      `
      html.dark {
          filter: invert(1) hue-rotate(180deg);
          background-color: #fafafa;
        }

      .undesiredElement {
        display: none !important;
      }

      .Table_table__DMjFH.Table_table__DMjFH tr:hover td {
        background-color: skyblue;
        transition:
          background-color 300ms linear;
      }

      .Table_table__DMjFH.Table_table__DMjFH tr:hover td:first-child {
        border-top-left-radius: 10px;
        border-bottom-left-radius: 10px;
      }

      .Table_table__DMjFH.Table_table__DMjFH tr:hover td:last-child {
        border-top-right-radius: 10px;
        border-bottom-right-radius: 10px;
      }

      textarea {
          border: 2px solid #767171;
          border-radius: 6px;
          padding: 5px;
          box-sizing: border-box;
      }

      .Table_table__DMjFH th {
        font-size: 20px;
        text-align: center
      }

      .Table_table__DMjFH td {
        font-size: 17px;
        text-align: center
      }

      .Table_table__DMjFH caption {
        font-size: 25px;
      }

      table thead {
        background-color: black;
      }

      table thead th {
        color: #d6dbe5 !important;
      }

      table tr {
        border-color: #ada7a7 !important;
      }

      .disclaimer {
        text-align: center;
        font-size: 30px;
        font-weight: bold;
        font-family: sans-serif;
        margin-bottom: 15px;
      }

      .toggle {
        position: relative;
        display: inline-block;
        width: 60px;
        height: 34px;
      }

      .toggle input {
        display: none;
      }

      .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: #d6d3d3;
        transition: 0.4s;
        border-radius: 34px;
      }

      .slider:before {
        position: absolute;
        content: "";
        height: 26px;
        width: 26px;
        left: 4px;
        bottom: 4px;
        background-color: #FFF;
        transition: 0.4s;
        border-radius: 50%;
      }

      input:checked + .slider {
        background-color: rgb(197, 60, 18);
      }

      input:checked + .slider:before {
        transform: translateX(26px);
      }

      .flightsStatistic {
        font-size: 18px;
        font-family: sans-serif;
      }

      .darkModeButton {
        font-size: 40px;
        padding: 0px 3px
      }

      .zone {
        font-weight: bold;
      }

      .zoneDiv {
        text-align: right;
      }

      .zoneButton {
        border: 2px solid;
        background-color: #757475e3;
        color: #fffdfd;
        padding: 10px 10px;
        font-weight: 600;
        font-family: sans-serif;
        border-radius: 10px;
        font-size: 14px;
        transition: box-shadow 0.2s ease-in;
      }

      .zoneButton:hover {
        box-shadow: #0037ad47 0px 0px 21px 0px;
      }

      .zoneButton:active {
        box-shadow: 0 0 0 0 transparent;
        background-color: #555555;
      }

      #liveHref {
        margin-left: 5px;
        -webkit-text-stroke: 2px orange;
        font-size: 13px;
      }
    `
    );

    document.adoptedStyleSheets = [...document.adoptedStyleSheets, cssStyleSheet];


    const departureTableElement = document.getElementsByClassName('Fids_fids__table__0Y2_e')[1].getElementsByTagName('Table')[0];

    const usAndCanadaFlightRegex = /^FI[68]\d{2}$/i;

    const zoneGates = {
      zone2: (flight, gate) => usAndCanadaFlightRegex.test(flight?.trim()) && /D2([1-3]|2b)$/i.test(gate),
      zone3: (flight, gate) => usAndCanadaFlightRegex.test(flight?.trim()) && /D3[1-9]$/i.test(gate),
      zone4: (flight, gate) => usAndCanadaFlightRegex.test(flight?.trim()) && /D2[4-9]$/i.test(gate),
    };

    const departureHeadersTh = departureTableElement.getElementsByTagName('th');
    const departureTableRowsEl = departureTableElement.getElementsByTagName('tbody')[0].getElementsByTagName('tr');

    const timeUpdateDiv = document.getElementsByClassName('Fids_fids__time__scfQ8')[0];

    /**
     * Disclaimer Module
     */
    const disclaimerModule = {
      addDisclaimer() {
        const disclaimerDiv = document.createElement('div')
        disclaimerDiv.classList.add('disclaimer')
        const disclaimerSpan1 = document.createElement('span')
        disclaimerSpan1.textContent = "Unofficial Version of"

        const disclaimerSpan2 = document.createElement('span')
        const linkFidsEl = document.createElement('a')
        linkFidsEl.href = 'https://www.kefairport.is/fids'
        linkFidsEl.target = '_blank'
        linkFidsEl.rel = 'noopener noreferrer'
        linkFidsEl.textContent = "Keflavik Airport FIDs Departures↗"
        linkFidsEl.title = 'Open the official Keflavik Airport Fids'
        linkFidsEl.style.textDecoration = 'underline'
        disclaimerSpan2.textContent = ' '
        disclaimerSpan2.append(linkFidsEl);

        disclaimerDiv.append(disclaimerSpan1, disclaimerSpan2);

        timeUpdateDiv.after(disclaimerDiv)
      }
    };

    /**
     * Zone Assignment module
     */
    const zoneAssignmentModule = {
      zoneAssignmentInfo: {
        zone1: [],
        zone2: [],
        zone3: [],
        zone4: [],
      },
      addZoneAssignmentColumn() {
        const afterColumnIndex = 10;

        const zoneAlreadyAssigned = Array.from(departureHeadersTh).some(thEl => thEl.textContent === 'Assignment')
        if (!zoneAlreadyAssigned) {
          const selectedTh = document.createElement('th');
          selectedTh.textContent = 'Assignment'
          departureHeadersTh[afterColumnIndex].after(selectedTh)
        }

        const addNamesInUlElement = (assignment) => {
          const ulEl = document.createElement('ul');
          assignment.map(name => {
            const liEl = document.createElement('li');
            liEl.textContent = name;
            return liEl;
          }).forEach(nameLi => ulEl.append(nameLi));

          return ulEl;
        }

        for (const row of departureTableRowsEl) {
          const tdEl = document.createElement('td');
          const columnsTd = row.getElementsByTagName('td');

          if (columnsTd.length === 0) {
            throw new Error("columnsTd should not be empty!")
          }

          const gate = columnsTd[10].textContent;

          const flightNumber = columnsTd[0].dataset.flightNumber;

          if (zoneGates.zone2(flightNumber, gate)) {
            tdEl.appendChild(addNamesInUlElement(this.zoneAssignmentInfo.zone2));
          } else if (zoneGates.zone3(flightNumber, gate)) {
            tdEl.appendChild(addNamesInUlElement(this.zoneAssignmentInfo.zone3));
          } else if (zoneGates.zone4(flightNumber, gate)) {
            tdEl.appendChild(addNamesInUlElement(this.zoneAssignmentInfo.zone4));
          }

          if (zoneAlreadyAssigned) {
            columnsTd[afterColumnIndex + 1].remove();
          }

          columnsTd[afterColumnIndex].after(tdEl);
        }
      },
      addZoneAssignmentButton() {
        const zonePromptsCommon = (zoneNumber, currentValues) => {
          const zoneInfo = prompt(`Please enter who is assigned to Zone ${zoneNumber} (Separated by comma if many):`, currentValues)
          if (zoneInfo === null || zoneInfo.trim() === ',' || zoneInfo.trim() === '') {
            alert(`The value entered [${zoneInfo}] is invalid, please try again!`);
            return null;
          } else {
            return zoneInfo.split(',').filter(Boolean).map(info => info.trim());
          }
        }

        const zonePrompts = () => {
          this.zoneAssignmentInfo.zone1 = zonePromptsCommon(1, this.zoneAssignmentInfo.zone1.join(','));
          this.zoneAssignmentInfo.zone2 = zonePromptsCommon(2, this.zoneAssignmentInfo.zone2.join(','));
          this.zoneAssignmentInfo.zone3 = zonePromptsCommon(3, this.zoneAssignmentInfo.zone3.join(','));
          this.zoneAssignmentInfo.zone4 = zonePromptsCommon(4, this.zoneAssignmentInfo.zone4.join(','));

          this.addZoneAssignmentColumn()
        }

        const zoneButton = document.createElement('button');
        zoneButton.type = 'button';
        zoneButton.textContent = 'Zone Assignment'
        zoneButton.classList.add('zoneButton');
        zoneButton.addEventListener('click', zonePrompts);

        const zoneDiv = document.createElement('div');
        zoneDiv.classList.add('zoneDiv');
        zoneDiv.appendChild(zoneButton);

        const disclaimerDiv = document.getElementsByClassName('disclaimer')[0];
        disclaimerDiv.after(zoneDiv);
      }
    };

    /**
     * Comment column module
     */
    const commentColumnModule = {
      createCommentElement() {
        const commentTd = document.createElement('td');
        const textArea = document.createElement('textarea');
        commentTd.appendChild(textArea);
        return commentTd;
      },
      addCommentColumn() {
        const columnTitleTh = document.createElement('th');
        columnTitleTh.textContent = 'Comment'

        departureHeadersTh[departureHeadersTh.length - 1].after(columnTitleTh)

        for (const row of departureTableRowsEl) {
          row.appendChild(this.createCommentElement())
        }
      }
    }

    /**
     * Selected Passenger Module
     */
    const selectedPassengerModule = {
      createToggleEl(flightNumber) {
        const labelTdEl = document.createElement('td');
        const labelEl = document.createElement('label');
        labelEl.classList.add('toggle')

        const checkboxEl = document.createElement('input')
        checkboxEl.type = 'checkbox'

        labelEl.appendChild(checkboxEl);

        const spanEl = document.createElement('span')
        spanEl.classList.add('slider')
        labelEl.appendChild(spanEl);

        labelTdEl.appendChild(labelEl)

        checkboxEl.onchange = function (event) {
          if (event.target.checked) {
            labelTdEl.parentElement.style.backgroundColor = 'navajowhite'
          } else {
            labelTdEl.parentElement.style.backgroundColor = 'transparent'
          }
        }

        return labelTdEl;
      },
      addSelectedPassengerFlagColumn() {
        const destinationColumnIndex = 4;
        const selectedTh = document.createElement('th');
        selectedTh.textContent = 'Has selected passengers?'
        departureHeadersTh[destinationColumnIndex].after(selectedTh)

        for (const row of departureTableRowsEl) {
          const flightNumber = row.getElementsByTagName('td')[0].textContent;
          const toggleEl = this.createToggleEl(flightNumber);
          row.getElementsByTagName('td')[destinationColumnIndex].after(toggleEl);
        }
      }
    }

    /**
     * Flight filter module
     */
    const flightsFilterModule = {
      filter() {
        const arrivalTableElement = document.getElementsByClassName('Fids_fids__table__0Y2_e')[0];
        arrivalTableElement.classList.add('undesiredElement');

        const undesiredColumnIndex = [1, 2, 3, 9];

        undesiredColumnIndex.forEach(i => departureHeadersTh[i].classList.add('undesiredElement'));

        for (const row of departureTableRowsEl) {
          const columnsTds = row.getElementsByTagName('td');
          if (columnsTds.length === 0) {
            continue;
          }

          const flightNumberTd = columnsTds[0]
          const flightNumber = flightNumberTd.textContent?.trim()

          if (!usAndCanadaFlightRegex.test(flightNumber)) {
            row.classList.add('undesiredElement')
          } else {
            row.style.backgroundColor = 'transparent'
            flightNumberTd.dataset.flightNumber = flightNumber;
            flightNumberTd.innerHTML = `${flightNumber} <a id='liveHref' href='https://www.flightradar24.com/${flightNumber}' target="_blank" title='Flight Live Track ✈️ (If departed)' rel='noopener noreferrer'>LIVE ✈︎ </a>`

            undesiredColumnIndex.forEach(i => columnsTds[i].classList.add('undesiredElement'))
          }
        }
      }
    }

    /**
     * Flights Statistic Module
     */
    const flightsStatisticModule = {
      zoneFlightsCount: {
        zone2: 0,
        zone3: 0,
        zone4: 0,
      },

      firstFlightSTD: '',
      lastFlightSTD: '',
      computeFlightsStatistics() {
        for (const row of departureTableRowsEl) {
          const columnsTds = row.getElementsByTagName('td');

          const gate = columnsTds[10].textContent;
          const flightNumber = columnsTds[0].dataset.flightNumber?.trim();

          if (zoneGates.zone2(flightNumber, gate)) {
            this.zoneFlightsCount.zone2++
          } else if (zoneGates.zone3(flightNumber, gate)) {
            this.zoneFlightsCount.zone3++
          } else if (zoneGates.zone4(flightNumber, gate)) {
            this.zoneFlightsCount.zone4++
          }

          if (usAndCanadaFlightRegex.test(flightNumber)) {
            if (!this.firstFlightSTD) {
              this.firstFlightSTD = columnsTds[6].textContent
            } else if (this.firstFlightSTD > columnsTds[6].textContent) {
              this.firstFlightSTD = columnsTds[6].textContent;
            }

            if (!this.lastFlightSTD) {
              this.lastFlightSTD = columnsTds[6].textContent
            } else if (this.lastFlightSTD < columnsTds[6].textContent) {
              this.lastFlightSTD = columnsTds[6].textContent;
            }
          }
        }
      },
      addFlightsStatistics() {
        this.computeFlightsStatistics()
        const departureCaptionEl = departureTableElement.getElementsByTagName('caption')[0];

        const flightsStatisticSpan = document.createElement('span');
        flightsStatisticSpan.classList.add('flightsStatistic');
        flightsStatisticSpan.innerHTML = ` ──── 🕒 •<span class='zone'>First STD:</span> ${this.firstFlightSTD} | •<span class='zone'>Last STD:</span> ${this.lastFlightSTD} ──📍•<span class='zone'>Zone 2:</span> ${this.zoneFlightsCount.zone2} flights | •<span class='zone'>Zone 3:</span> ${this.zoneFlightsCount.zone3} flights | •<span class='zone'>Zone 4:</span> ${this.zoneFlightsCount.zone4} flights`

        departureCaptionEl.textContent = 'US/Canada Departure flights only'
        departureCaptionEl.appendChild(flightsStatisticSpan);
      }
    }

    const darkMode = {
      setup() {
        const modeContainerDiv = document.createElement('div')
        modeContainerDiv.classList.add('modeContainerDiv')
        const modeButton = document.createElement('button');
        modeButton.type = 'button'
        modeButton.classList.add('darkModeButton');
        modeButton.textContent = '☀';
        modeButton.title = 'Switch to dark mode';


        modeButton.addEventListener('click', function () {
          const isDarkMode = document.getElementsByTagName('html')[0].classList.toggle('dark');
          modeButton.textContent = (isDarkMode ? '⛭' : '☀');
          modeButton.title = `Switch to ${isDarkMode ? 'light' : 'dark'} mode`;
        })

        modeContainerDiv.appendChild(modeButton);
        timeUpdateDiv.after(modeContainerDiv)
      }
    }

    const allGatesClosedNotificationModule = {
      observeFlightsDataRequest() {
        const isUsCanadaFlightClosed = (allFlights) => {
          const isoTodayDate = new Date().toISOString().slice(0, 10);
          const gateClosedStatus = new Set(['BDC', 'ATD', 'OFF']);

          const usCanadaTodayFlights = allFlights.value
            .filter(flight => {
              const flightNumber = `${flight.AirlineIATA}${flight.FlightNumber}`?.trim()
              return flight.DepartureArrivalType === 'D' &&
                usAndCanadaFlightRegex.test(flightNumber) &&
                new Date(flight.ScheduledDateTime).toISOString().slice(0, 10) === isoTodayDate
            });
          return usCanadaTodayFlights.length > 0 &&
            usCanadaTodayFlights.every(flight => gateClosedStatus.has(flight.FlightStatus?.toUpperCase()));
        }

        const notifyClosedGates = (flights) => {
          if (!closedGatesNotified) {
            if (isUsCanadaFlightClosed(flights)) {
              closedGatesNotified = true;
              alert(`${new Date().toLocaleTimeString()}: All today US🇺🇸/CANADA🇨🇦 flights are Closed/Departed 🔒`);
            } else {
              console.log('Some or All US/CANADA flights are not open yet or still open, sorry you have to wait!!!!!')
            }
          }
        }

        let closedGatesNotified = false;

        const originalFetch = window.fetch;

        window.fetch = async function (...args) {
          const response = await originalFetch.apply(this, args);

          const uri = args[0];
          if (typeof uri === 'string' && uri?.trim()?.toLowerCase()?.startsWith('/api/sourcedata') && response.ok) {
            const clonedFlightDataResponse = response.clone();

            clonedFlightDataResponse.json().then(flights => {
              notifyClosedGates(flights);
            }).catch(err => console.log(`Error while intercepting [${uri}]:`, err));
          }

          return response;
        };
      },
    }

    disclaimerModule.addDisclaimer();

    commentColumnModule.addCommentColumn();
    selectedPassengerModule.addSelectedPassengerFlagColumn();
    flightsFilterModule.filter();
    zoneAssignmentModule.addZoneAssignmentButton();
    flightsStatisticModule.addFlightsStatistics();
    darkMode.setup();
    allGatesClosedNotificationModule.observeFlightsDataRequest();
  })()