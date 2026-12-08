# Section A — Predict the Output 
Question:1 
# Local Variable in a Function
# def show_number():
#     number = 5
#     number = number + 1
#     print(number)

# show_number()
# show_number()

Answer:1 
#6 
#6 

Question:2 
# Local and Global Variables with the Same Name
number = 100

# def show_number():
#     number = 50
#     print("Inside:", number)

# show_number()
# print("Outside:", number)

Answer:2 
# Inside: 50
# Outside: 100


Question:3 
# Reading a Global Variable
# college = "ABC College"

# def display():
#     print("Welcome to", college)

# display()
# print(college)

Answer:3 
# Welcome to ABC College
# ABC College

Question:4 
#  Reading a Global Variable Before Assigning the Same Name Locally
# x = 10

# def demo():
#     print(x)
#     x = 20

# demo()
# Write the error type and explain why Python does not print 10.

Answer:4
# error type ===> UnboundLocalError: cannot access local variable 'x' where it is not associated with a value
# first print(x) searching x value locally and x is present locally but after print(x) therefore for print(x) x is take declaration part of x not assign value.

Question:5 
# Using a Different Local Variable Name
x = 10

# def demo():
#     print(x)
#     local_x = 20
#     print(local_x)

# demo()
# print(x)

Answer:5 
# 10
# 20
# 10


Question:6 
# Updating a Global Variable
score = 15

# def update_score():
#     global score
#     score = score + 5
#     print("Inside:", score)

# update_score()
# print("Outside:", score)

Answer:6
# Inside: 20 
#Outside: 20

Question:7 
# Updating a Global Variable
# def first():
#     value = 10
#     print(value)

# def second():
#     value = 25
#     print(value)

# first()
# second()
# first()
Answer:7 
# 10
# 25
# 10


Question:8 
# Variable Created Inside an if Block
# if True:
#     message = "Python is easy"

# print(message)

Answer:8 
# Python is easy

Question:9 
# Variable Created Inside a for Loop
# for number in range(4):
#     pass

# print(number)
Answer:9 
# 3


Question:10 
#  An Existing Variable Used by a for Loop
# number = 100

# for number in range(2, 5):
#     pass

# print(number)

Answer:10
# 4

Question:11 
# A Loop That Does Not Execute
# for count in range(0):
#     pass

# print(count)
# Identify the error and explain why the loop variable was not assigned a value.

Answer:11 
# NameError: name 'count' is not defined. Did you mean: 'round'?

Question:12 
# Variable Created Inside a while Loop
count = 1

# while count <= 4:
#     last_value = count * 2
#     count += 1

# print(last_value)

Answer:12 
# 8

Question:13 
# A while Loop That Does Not Execute
# count = 5

# while count < 5:
#     result = count * 10

# print(result)

Answer:13 
# NameError: name 'result' is not defined
# these error occur because count is equal to 5 and while condition allow only less than 5 values.Therefore result is not excess result value.


# Section B — Statement-Based Programming Questions (Q19–Q35)

# Student Marks and Result Display

Question:21
# Write a function named display_result() that accepts a student's name and marks.

# Requirements:

# Store the student's name and marks in local variables or parameters.
# Calculate the percentage assuming the total marks are 100.
# Print the student's name, marks, and percentage.
# Call the function for at least three students.
# Use the same parameter names in the function; each call should work independently.
Answer:21

# def display_result(name,marks):
#     persentage = (marks*100)/100
#     print("Student name =",name)
#     print("Student marks =",marks)
#     print("Persentage =",persentage)

# display_result("Prince",76)



Question:22 
# Create a global variable named visitor_count and initialize it to 0.

# Write a function named record_visit().

# Requirements:

# Use the global keyword to update visitor_count.
# Increase the count by 1 every time the function is called.
# Print the updated visitor count.
# Call the function at least five times.
# Finally, print the total number of visitors outside the function.
Answer:22 

# visitor_count = 0
# def record_visit():
#     global visitor_count
#     visitor_count = visitor_count+1
#     print(visitor_count)

# record_visit()
# record_visit()
# record_visit()


#1
#2
#3








































