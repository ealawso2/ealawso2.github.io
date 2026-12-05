/*
 * Steep & Brew shared JavaScript
 * - Builds the homepage calendar when its elements are present.
 * - Provides demonstration-only form feedback on the Events page.
 *
 * Sample January 2027 schedule for the fictional Steep & Brew café.
 */

document.addEventListener("DOMContentLoaded", () => {
    const events = {
        "2027-01-09": "Pollinator Garden Workshop · 10:00 AM–11:30 AM",
        "2027-01-16": "Tea Tasting · 2:00 PM–3:30 PM",
        "2027-01-23": "Garden Craft Night · 5:30 PM–7:00 PM",
        "2027-01-30": "Garden Book Club · 10:00 AM–11:00 AM"
    };

    const monthYear = document.getElementById("monthYear");
    const calendarDays = document.getElementById("calendarDays");
    const eventDetails = document.getElementById("eventDetails");
    const prevMonth = document.getElementById("prevMonth");
    const nextMonth = document.getElementById("nextMonth");

    // Calendar code only runs on the homepage.
    if (monthYear && calendarDays && eventDetails && prevMonth && nextMonth) {
        // Open to the sample schedule month so visitors immediately see the events.
        let currentDate = new Date(2027, 0, 1);
        let selectedDate = null;

        function formatDate(dateKey) {
            const [year, month, day] = dateKey.split("-").map(Number);
            return new Date(year, month - 1, day).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
            });
        }

        function displayCalendar() {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();

            monthYear.textContent = currentDate.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric"
            });

            // Preserve weekday headings and replace only generated date cells.
            calendarDays.querySelectorAll(".calendar-day").forEach(day => day.remove());

            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            for (let i = 0; i < firstDay; i += 1) {
                const emptyDay = document.createElement("div");
                emptyDay.classList.add("calendar-day", "empty");
                emptyDay.setAttribute("aria-hidden", "true");
                calendarDays.appendChild(emptyDay);
            }

            for (let day = 1; day <= daysInMonth; day += 1) {
                const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const dayButton = document.createElement("button");

                dayButton.type = "button";
                dayButton.textContent = day;
                dayButton.classList.add("calendar-day");
                dayButton.setAttribute("aria-label", formatDate(dateKey));

                if (events[dateKey]) {
                    dayButton.classList.add("has-event");
                    dayButton.setAttribute("aria-label", `${formatDate(dateKey)}: ${events[dateKey]}`);
                }

                if (dateKey === selectedDate) {
                    dayButton.classList.add("selected");
                    dayButton.setAttribute("aria-pressed", "true");
                } else {
                    dayButton.setAttribute("aria-pressed", "false");
                }

                dayButton.addEventListener("click", () => {
                    selectedDate = dateKey;

                    if (events[dateKey]) {
                        const heading = document.createElement("h4");
                        const description = document.createElement("p");
                        heading.textContent = formatDate(dateKey);
                        description.textContent = events[dateKey];
                        eventDetails.replaceChildren(heading, description);
                    } else {
                        const message = document.createElement("p");
                        message.textContent = "No event is scheduled for this date. Check the Events page for gathering details.";
                        eventDetails.replaceChildren(message);
                    }

                    displayCalendar();
                });

                calendarDays.appendChild(dayButton);
            }
        }

        function changeMonth(offset) {
            currentDate = new Date(
                currentDate.getFullYear(),
                currentDate.getMonth() + offset,
                1
            );
            selectedDate = null;
            const message = document.createElement("p");
            message.textContent = "Select a date to check for scheduled events.";
            eventDetails.replaceChildren(message);
            displayCalendar();
        }

        prevMonth.addEventListener("click", () => changeMonth(-1));
        nextMonth.addEventListener("click", () => changeMonth(1));

        displayCalendar();
    }

    // Demo forms validate normally, then show local-only feedback.
    document.querySelectorAll(".demo-form").forEach(form => {
        form.addEventListener("submit", event => {
            event.preventDefault();

            if (!form.reportValidity()) {
                return;
            }

            const status = form.querySelector(".form-status");
            if (status) {
                status.textContent = "Thank you! This is a demonstration form, so your information has not been sent or stored.";
            }

            form.reset();
        });
    });
});