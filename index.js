const cssStyleSheet = new CSSStyleSheet()

cssStyleSheet.replaceSync(
  `
    .undesiredElement {
      display: none !important;
    }

    .Table_table__DMjFH.Table_table__DMjFH tr:hover td {
      background-color: skyblue;
      transition:
        background-color 300ms linear,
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
  `
);

document.adoptedStyleSheets = [...document.adoptedStyleSheets, cssStyleSheet];

const arrivalTableElement = document.getElementsByClassName('Fids_fids__table__0Y2_e')[0];
const departureTableElement = document.getElementsByClassName('Fids_fids__table__0Y2_e')[1];


/**
 * Disclaimer Module
 */
const disclaimerModule = {
  addDisclaimer() {
    const timeUpdateDiv = document.getElementsByClassName('Fids_fids__time__scfQ8')[0];
    const disclaimerDiv = document.createElement('div')
    disclaimerDiv.classList.add('disclaimer')
    const disclaimerSpan1 = document.createElement('span')
    disclaimerSpan1.textContent = "Unofficial Version of"

    const disclaimerSpan2 = document.createElement('span')
    const linkFidsEl = document.createElement('a')
    linkFidsEl.href = 'https://www.kefairport.is/fids'
    linkFidsEl.target = '_blank'
    linkFidsEl.textContent = "Keflavik Airport FIDs Departures↗"
    linkFidsEl.title = 'Open the official Keflavik Airport Fids'
    linkFidsEl.style.textDecoration = 'underline'
    disclaimerSpan2.textContent = ' '
    disclaimerSpan2.append(linkFidsEl);

    disclaimerDiv.append(disclaimerSpan1, disclaimerSpan2);

    timeUpdateDiv.after(disclaimerDiv)
  }
};

disclaimerModule.addDisclaimer();


const zoneGates = {
  zone2: (gate) => /D2([1-3]|2b)$/i.test(gate),
  zone3: (gate) => /D3[1-9]$/i.test(gate),
  zone4: (gate) => /D2[4-9]$/i.test(gate),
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

    const headersTh = departureTableElement.getElementsByTagName('th');

    const zoneAlreadyAssigned = Array.from(headersTh).some(thEl => thEl.textContent === 'Assignment')
    if (!zoneAlreadyAssigned) {
      const selectedTh = document.createElement('th');
      selectedTh.textContent = 'Assignment'
      headersTh[afterColumnIndex].after(selectedTh)
    }

    const tbodyElement = departureTableElement.getElementsByTagName('tbody')[0];
    const dataRowElements = tbodyElement.getElementsByTagName('tr');

    for (const row of dataRowElements) {
      const labelTdEl = document.createElement('td');
      const columnsTd = row.getElementsByTagName('td');

      if (zoneGates.zone2(columnsTd[10].textContent)) {
        labelTdEl.textContent = this.zoneAssignmentInfo.zone2.join(', ');
      } else if (zoneGates.zone3(columnsTd[10].textContent)) {
        labelTdEl.textContent = this.zoneAssignmentInfo.zone3.join(', ');
      } else if (zoneGates.zone4(columnsTd[10].textContent)) {
        labelTdEl.textContent = this.zoneAssignmentInfo.zone4.join(', ');
      }

      if (zoneAlreadyAssigned) {
        columnsTd[afterColumnIndex + 1].remove();
      }

      columnsTd[afterColumnIndex].after(labelTdEl);
    }
  },
  addZoneAssignmentButton() {
    const zonePromptsCommon = (zoneNumber, currentValues) => {
      const zoneInfo = prompt(`Please enter who is assigned to Zone ${zoneNumber} (Seperated by comma if many):`, currentValues)
      if (zoneInfo === null || zoneInfo.trim() === ',' || zoneInfo.trim() === '') {
        alert(`The value entered [${zoneInfo}] is invalid, please try again!`);
        return null;
      } else {
        return zoneInfo.trim().split(',');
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

zoneAssignmentModule.addZoneAssignmentButton();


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

    departureTableElement.getElementsByTagName("tr")[0].appendChild(columnTitleTh)

    const tbodyElement = departureTableElement.getElementsByTagName('tbody')[0];
    const dataRowElements = tbodyElement.getElementsByTagName('tr');

    for (const row of dataRowElements) {
      row.appendChild(this.createCommentElement())
    }
  }
}

commentColumnModule.addCommentColumn();


/**
 * Selected Passenger Module
 */
const selectedPassengerModule = {
  createToggleEl() {
    const labelTdEl = document.createElement('td');
    const labelEl = document.createElement('label');
    labelEl.classList.add('toggle')

    const checkboxEl = document.createElement('input')
    checkboxEl.type = 'checkbox'
    checkboxEl.id = 'btnToggle'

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
    departureTableElement.getElementsByTagName('th')[destinationColumnIndex].after(selectedTh)

    const tbodyElement = departureTableElement.getElementsByTagName('tbody')[0];
    const dataRowElements = tbodyElement.getElementsByTagName('tr');

    for (const row of dataRowElements) {
      const toggleEl = this.createToggleEl();
      row.getElementsByTagName('td')[destinationColumnIndex].after(toggleEl);
    }
  }
}

selectedPassengerModule.addSelectedPassengerFlagColumn();

const departureTableRows = document.getElementsByClassName('Fids_fids__table__0Y2_e')[1]
  .getElementsByTagName('Table')[0].getElementsByTagName('tr');


arrivalTableElement.classList.add('undesiredElement')

const usAndCanadaFlightRegex = /FI[68]\d{2}/i

const undesiredColumnIndex = [1, 2, 3, 9];

const headerColumns = departureTableRows[0].getElementsByTagName('th')

undesiredColumnIndex.forEach(i => headerColumns[i].classList.add('undesiredElement'));

const zoneFlightsCount = {
  zone2: 0,
  zone3: 0,
  zone4: 0,
}

let firstFlightSTD, lastFlightSTD = ''


for (const row of departureTableRows) {

  const columnsTds = row.getElementsByTagName('td');
  if (columnsTds.length === 0) {
    continue;
  }

  const flightNumberTd = columnsTds[0]
  const flightNumber = flightNumberTd.textContent

  if (!usAndCanadaFlightRegex.test(flightNumber)) {
    row.classList.add('undesiredElement')
  } else {
    row.style.backgroundColor = 'transparent'
    flightNumberTd.innerHTML = `<a href='https://www.flightradar24.com/${flightNumber}' target="_blank" title='Live Track ✈️ (If departed)'> ${flightNumber} ↗️</a>`

    undesiredColumnIndex.forEach(i => columnsTds[i].classList.add('undesiredElement'))

    if (zoneGates.zone2(columnsTds[10].textContent)) {
      zoneFlightsCount.zone2++
    } else if (zoneGates.zone3(columnsTds[10].textContent)) {
      zoneFlightsCount.zone3++
    } else if (zoneGates.zone4(columnsTds[10].textContent)) {
      zoneFlightsCount.zone4++
    }

    if (!firstFlightSTD) {
      firstFlightSTD = columnsTds[6].textContent
    } else if (firstFlightSTD > columnsTds[6].textContent) {
      firstFlightSTD = columnsTds[6].textContent;
    }

    if (!lastFlightSTD) {
      lastFlightSTD = columnsTds[6].textContent
    } else if (lastFlightSTD < columnsTds[6].textContent) {
      lastFlightSTD = columnsTds[6].textContent;
    }
  }
}

/**
 * Flights Statistic Module
 */
const flightsStatisticModule = {
  addFlightsStatistics() {
    const departureCaptionEl = document.getElementsByTagName('table')[1].getElementsByTagName('caption')[0];

    const flightsStatisticSpan = document.createElement('span');
    flightsStatisticSpan.classList.add('flightsStatistic')
    flightsStatisticSpan.innerHTML = ` ──── 🕒 •<span class='zone'>First STD:</span> ${firstFlightSTD} | •<span class='zone'>Last STD:</span> ${lastFlightSTD} ──📍•<span class='zone'>Zone 2:</span> ${zoneFlightsCount.zone2} flights | •<span class='zone'>Zone 3:</span> ${zoneFlightsCount.zone3} flights | •<span class='zone'>Zone 4:</span> ${zoneFlightsCount.zone4} flights`

    departureCaptionEl.textContent = 'US/Canada Departures'
    departureCaptionEl.appendChild(flightsStatisticSpan);
  }
}

flightsStatisticModule.addFlightsStatistics();
