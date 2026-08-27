# TrackFlow Bug Report

## Assignment

**Fix the Broken Form: Validation & Submission — Challenge #5**

The original form rendered and accepted input, but its submission behavior did not protect the backlog from incomplete, duplicate, or ambiguous reports. The issues below were reproduced from the assignment brief and mapped to their root causes before implementation.

## Findings and root causes

| Bug | Observable behavior | Root cause | Fix applied |
| --- | --- | --- | --- |
| 1. Empty submissions | Clicking Submit with every field blank allowed the request path to continue instead of stopping at the form. | `validate()` did not build a real errors map, and the submit handler did not use validation as a gate. | `validate(data)` now returns one message per invalid field. `handleSubmit` sets the errors and returns before the API call whenever the map is non-empty. |
| 2. Duplicate submissions | The Submit button stayed active while the simulated request was in flight, so rapid clicks could start multiple requests. | There was no loading state connected to the submission lifecycle. | `loading` is set before `await`, the submit button reads `disabled={loading}`, and its label changes to `Submitting…`. |
| 3. Form not cleared | After a successful report, the confirmation appeared but the old values remained in the form. | The success path did not reset the controlled form state. | The success path calls `setForm(EMPTY_FORM)` after receiving the bug ID. |
| 4. Server errors swallowed | A title containing `login` produced the mock API conflict, but no useful failure feedback was shown. | The `catch` path did not route the rejected API error to visible UI state. | Structured field errors are mapped to `errors`; general failures are stored in `serverError` and rendered in a banner. |
| 5. No field-level messages | Submitting with a blank Title did not show a message beside the Title input. | Error state was not wired into the render tree, so computed errors were invisible to the user. | Every validated field uses an error border, `aria-invalid`, and a conditional `FieldMessage` rendered directly below the control. |
| 6. Invalid step count | Negative, fractional, or missing reproduction-step counts were not rejected consistently. | `stepsCount` had no complete validation rule. | The number must be a whole integer greater than zero; the input also uses `min="1"` and `step="1"`. |

## Validation scenarios

The finished app was checked against the required scenarios:

1. An empty form shows field-level messages and does not call the API.
2. A blank Title is highlighted and shows `Bug title is required.` beside the field.
3. A missing Severity selection shows a message beside the select control.
4. A missing Description shows a message beside the textarea.
5. A missing, negative, fractional, or zero Steps value is rejected.
6. A valid submission disables the button during the 1.8-second API call, displays `Submitting…`, resets the fields on success, and shows the returned bug ID.
7. A title containing `login` shows the structured conflict beside the Title field.
8. Loading is restored in `finally`, so the form can be used again after success or failure.

## Deployment

A temporary public preview is available at [https://5173-iwlzkn8i2vxrldtobklby-a68e7514.us3.manus.computer](https://5173-iwlzkn8i2vxrldtobklby-a68e7514.us3.manus.computer). The project is configured for Vite and can be published as a static site; GitHub Pages activation requires Pages permission not available to the current GitHub token.
