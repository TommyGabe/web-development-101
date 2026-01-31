Dog Years Converter
Project Description
This JavaScript program calculates a user's age in "dog years." Unlike the common misconception that one human year equals seven dog years, this project uses a more accurate calculation that accounts for a dog's rapid maturation during its first two years of life.

How It Works
The script performs the conversion using the following logic:

Early Years: The first 2 years of a dog's life count as 10.5 dog years each.

Later Years: Each following year counts as 4 dog years.

The program creates variables to store these values, performs the arithmetic, and outputs the final result using string interpolation.

Code Structure
The script is organized into sequential tasks:

Task 1-2: Variable declaration for age and early years.

Task 3: Calculation of the first two years (multiplied by 10.5).

Task 4-5: Calculation of the remaining years (multiplied by 4).

Task 6: Debugging/Checking values.

Task 7-9: Final summation, string formatting, and output.

Usage
To run this script, ensure you have Node.js installed or use a browser console.

Clone the repository.

Navigate to the project directory.

Run the file using the command:

Bash
node dogYears.js
Output Example
Plaintext
21
88
My name is tommy. I am 24 years old in human years, which is 109 years old in dog years.
Technologies Used
JavaScript (ES6)

String Interpolation (Template Literals)

Arithmetic Operators

String Methods (.toLowerCase())
