# Browser validation notes

- The Vite app rendered at `http://localhost:5173/` with the TrackFlow bug-report form.
- Submitting the empty form rendered visible messages beside Title, Severity, Reproduction steps, and Description; the form did not navigate or show a success state.
- A valid title, steps count, and description were entered successfully. Severity remains to be selected before the success and loading scenarios can be tested.


- Selecting High severity completed a valid form. Submitting it immediately changed the button label to `Submitting…` and rendered it disabled while the mock request was pending.


- After the delayed success response, the app displayed a generated bug ID and reset Title, Severity, Reproduction steps, and Description to their empty states while restoring the button.
- A login-related title with valid steps and description is prepared for the structured 409 field-error scenario; Severity still needs to be selected.


- The login-conflict submission also entered the `Submitting…` disabled state, confirming the same duplicate-click protection applies on the failure path.


- The login title produced the expected field-level message, `A bug report with a login-related title cannot be created.`, directly below Title, and loading returned to the normal state.
- The Reproduction steps field now contains `-5` for the negative-value validation check.


- Submitting `-5` rendered `Steps must be a whole number greater than 0.` beside Reproduction steps and returned immediately to the normal button state, confirming the API was gated by client-side validation.
