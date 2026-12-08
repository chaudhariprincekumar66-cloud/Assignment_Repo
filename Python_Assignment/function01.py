# Section A — Basic Function Practice
Question:1 
#  Display a Welcome Message
# Task

# Create a function named display_welcome() that displays the following message:

# ================================
#    Welcome to Python Programming
#        Let's learn Functions!
# ================================
# Call the function three times.
Answer:1 
# def display_wwelcome():
#     print("======================================\n Welcome to Python Programming\n let's learn Function!\n======================================")


# display_wwelcome()
# display_wwelcome()


Question:2 
# Student Introduction Card
# Task

# Create a function named display_student_card(name, age, course).

# The function should display the student's details in the following format:
Answer:2 

# def display_student_card(name, age, course):
#     Name = name
#     Age = age
#     Course = course
#     print("+-----------------------------+\n|       Student Card          |\n+-----------------------------+")
#     print("| Name : ",Name,"       |")
#     print("| Age : ",Age,"                  |")
#     print("| Course : ",Course,"           |")
#     print("+-----------------------------+")

# display_student_card("prince kumar",18,"B.Tech")


# def display_student_card(name, age, course):
#     print(f"+--------------------------------+")
#     print(f"|         STUDENT CARD           |")
#     print(f"+--------------------------------+")
#     print(f"| Name   :{name:^23}|") #center
#     print(f"| Age    :{age:>23}|") # left
#     print(f"| Course :{course:<23}|") #right
#     print(f"+--------------------------------+")
# display_student_card("Rahul", 18, "B.Tech")
Question:3 
# Square, Cube, and Double
# Create three separate functions:

# calculate_square(number)
# calculate_cube(number)
# calculate_double(number)
# Each function should calculate and display its respective result.

# Sample function calls

# calculate_square(4)
# calculate_cube(4)
# calculate_double(4)

Answer:3 

# def calculate_square(number):
#     return number*number

# def calculate_cube(number):
#     return number*number

# def calculate_double(number):
#     return number*number

# print("Square:",calculate_square(4))
# print("Cube:",calculate_cube(4))
# print("Double:",calculate_double(4))


Question:4 
# Create a function named calculate_simple_interest(principal, rate, time).

# Calculate simple interest using:

# [ SI = \frac{P \times R \times T}{100} ]

# Also calculate the final amount:

# [ Amount = Principal + SI ]

# Display both values.

# Sample function call

# calculate_simple_interest(5000, 5, 2)

Answer:4 
# def calculate_simple_interest(principal,rate,time):
#     print("Principal : ",principal)
#     print("Rate : ",rate,"%")
#     print("Time : ",time)
#     print("Simple Interest : ", (principal*rate*time)/100)

# (calculate_simple_interest(5000,5,2))

    

Question:5
# Even or Odd Checker
# Create a function named check_even_odd(number).

# The function should display whether the given number is even or odd.

Answer:5 
# n = int(input("Enter an intiger:"))
# def check_even_odd(number):
#     if number%2==0:
#         print(number,"is an Even number")
#     else:
#         print(number,"is an odd number")

# (check_even_odd(n))


Question:6 
# Find the Larger Number
# Create a function named find_largest(number_1, number_2) that returns the larger of the two numbers.

# Outside the function:

# Call the function.
# Store the returned value in a variable.
# Display the result.
# Do not print the answer from inside the function.

Answer:6 
# def find_largest(number_1, number_2):
#     if number_1>number_2:
#         print(number_1)
#     else:
#         print(number_2)

# find_largest(5,10)


Question:7 
# Temperature Converter
# Create two functions:

# celsius_to_fahrenheit(celsius) — returns Fahrenheit.
# fahrenheit_to_celsius(fahrenheit) — returns Celsius.
# Use these formulas:

# [ F = \frac{9}{5} \times C + 32 ]

# [ C = \frac{5}{9} \times (F - 32) ]

# Display the returned values outside the functions.

Answer:7 
# def celsius_to_fahrenheit(celsius):
#     F = (celsius*9/5)+32
#     print("Temperature in celsius : ",F)
# celsius_to_fahrenheit(45)

# def fahrenheit_to_celsius(fahrenheit):
#     c = (fahrenheit*5/9)-32
#     print("Temperature in farenheit : ",c)
# fahrenheit_to_celsius(105)


Question:8 
# Understand the Difference Between print() and return
# Study the following functions:

# def calculate_sum_1(a, b):
    
#     print(a + b)


# def calculate_sum_2(a, b):
#     return a + b
# Task

# Call both functions with the values 10 and 20.
# Store the result of each function call in a separate variable.
# Display both variables.
# Predict the output before running the code.

# calculate_sum_1(7,8)
# print(calculate_sum_2(5,6))



Question:9 
# Total Marks and Percentage
# Create a function named:

# calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5)
# The function should:

# Calculate the total marks.
# Calculate the percentage, assuming every subject is out of 100.
# Return both the total marks and percentage.
# Outside the function, receive both returned values in separate variables and display them.

Answer:9 
# def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
#     total_marks = mark_1+mark_2+mark_3+mark_4+mark_5
#     percentage = (total_marks*100)/500
#     print("Total Marks = ",total_marks)
#     print("Percentage = ",percentage)

# calculate_result(50,96,87,63,55)


Question:10 
# Rectangle Area and Perimeter
# Create a function named rectangle_details(length, breadth).

# Calculate:

# Area = Length × Breadth
# Perimeter = 2 × (Length + Breadth)
# Return both values from the function. Store them in two separate variables outside the function and display them.
Answer:10 
# def rectangle_details(length, breadth):
#     area = length*breadth
#     perimeter = 2*(length+breadth)
#     print("Area = ",area)
#     print("Perimeter = ",perimeter)

# rectangle_details(25,10)


Question:11 
# Personalized Greeting
# Create a function:

# greet_user(name, message="Welcome to Python!")
# The function should display the user's name and greeting message.

# Call the function in all three ways:


Answer:11 
# def greet_user(name, message="Welcome to Python!"):
#     print("Name = ",name)
#     print("Message = ",message)

# greet_user("Rahul","Good Morning!")
# greet_user("Priya")
# greet_user("Aman",message="Keep Learning")


Question:12 
# Electricity Bill Calculator
# Create a function named:

# calculate_electricity_bill(units, rate=7)
# Calculate the bill using:

# Bill = Units × Rate
# The default rate is ₹7 per unit. Return the bill and display it outside the function.

# Call the function:

# By passing only units.
# By passing units and a different rate.
# By using keyword arguments.
# Sample calls

# bill_1 = calculate_electricity_bill(100)
# bill_2 = calculate_electricity_bill(100, 8)
# bill_3 = calculate_electricity_bill(rate=6, units=100)

Answer:12 
# def calculate_electricity_bill(units, rate=7):
    # bill = units*rate
    # print("Bill = ",bill)
#==> By passing only units.
# calculate_electricity_bill(5)
#==> By passing units and a different rate.
# calculate_electricity_bill(6,5)
#==> By using keyword arguments.
# calculate_electricity_bill(units=2)


Question:13 
# Employee Salary Calculator
# Create a function:

# calculate_salary(basic_salary, bonus=2000, deduction=500)
# Calculate the final salary using:

# Final Salary = Basic Salary + Bonus - Deduction
# Return the final salary.

# Call the function in these four ways:

# Pass only the basic salary.
# Pass basic salary and bonus.
# Pass all three arguments positionally.
# Pass the arguments using keyword names.


Answer:13 
# def calculate_salary(basic_salary, bonus=2000, deduction=500):
#     Final_salary = (basic_salary + bonus - deduction)
#     print("Final Salary = ",Final_salary)

# #==> Pass only the basic salary.
# calculate_salary(25000)
# calculate_salary(25000,3000)
# calculate_salary(25000,3000,1000)
# calculate_salary(basic_salary=25000,deduction=800,bonus=4000)


Question:14 
# Number Digit Counter
# Create a function named count_digits(number) that returns the total number of digits in the given integer.

# Do not convert the number into a string. Use arithmetic operators and a loop.

Answer:14 
# N = abs(int(input("Enter an intiger = ")))
# import math

# def count_digits(p):
#     if p ==0:
#         print("1")
#     else:
     
#         sum = 0
#         val = int(math.log10(p))+1

#         for i in range(val):
#             sum +=1
#         print(sum)
# (count_digits(N))

    
Question:15 
# Create a function named sum_of_digits(number) that returns the sum of all digits of the given number.

# Use a loop and the % and // operators.

# Sample

# result = sum_of_digits(482)
# print("Sum of digits:", result)
    
Answer:15 
# N = int(input("Enter an intiger = "))
# import math
# def sum_of_digits(n): 
#     val = int(math.log10(n))+1
#     sum = 0
#     for i in range(val):
#          p = n%10
#          sum +=p
#          n = n//10

#     print("Sum digits = ",sum)

# sum_of_digits(N)


Question:16 
# Reverse a Number
# Create a function named reverse_number(number) that returns the number formed by reversing its digits.

# Use a loop and arithmetic operators. Do not convert the number into a string.

# Sample

# result = reverse_number(4826)
# print("Reversed number:", result)


Answer:16 
# N = int(input("Enter an intiger = "))
# import math
# def reverse_number(n):
#     mul = 0
#     val = int(math.log10(n))+1
#     for i in range(val):
#         p = n%10 
#         mul = mul*10 + p
#         n = n//10

#     print("Reverse number = ",mul)

# reverse_number(N)



Question:17 
# Palindrome Number Checker
# Create a function named is_palindrome(number) that returns True if the given number reads the same forward and backward; otherwise, it returns False.

# Use arithmetic operators and a loop. Do not convert the number into a string.

# Outside the function, display a suitable message based on the returned value.

# Sample

# result = is_palindrome(121)
# print(result)

Answer:17 

# N = int(input("Enter an intiger = "))
# origin = N
# import math
# def reverse_number(n):
#     mul = 0
#     val = int(math.log10(n))+1
#     for i in range(val):
#         p = n%10 
#         mul = mul*10 + p
#         n = n//10
#     if origin ==mul:
#         print("Palindrone number")






























