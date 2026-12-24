import { STUDENT_NAME, STUDENT_ROLL_NUMBER } from "../constants.js";

export default function Footer() {
  return (
    <footer className="footer">
      <span>
        Student Name: <strong>{STUDENT_NAME}</strong>
      </span>
      <span>
        Roll Number: <strong>{STUDENT_ROLL_NUMBER}</strong>
      </span>
    </footer>
  );
}
