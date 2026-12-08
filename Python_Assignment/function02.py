Question:1 
# Function Call with Two Arguments
# Predict the output:

# def show_details(name, age):
#     print("Name:", name)
#     print("Age:", age)


# show_details("Riya", 19)
# show_details("Aman", 20)

Answer:1 
# Name : Riya 
# Age : 19
# Name : Aman
# Age :20

Question:2 
# Returning a Value
# Predict the output:

# def calculate_sum(a, b):
#     return a + b


# answer = calculate_sum(12, 8)
# print("Answer:", answer)
# print(calculate_sum(5, 7))

Answer:2 
# 20
# 12 

Question:3 
# Return Does Not Mean Print
# Predict the output:

# def multiply(a, b):
#     result = a * b
#     return result


# multiply(4, 5)
# print("Function completed")

Answer:3 
# Function completed


Question: 4 
# Using a Returned Value in Another Calculation
# Predict the output:

# def square(number):
#     return number * number


# result = square(5)
# final_result = result + 10

# print(result)
# print(final_result)

Answer:4 
# 25
# 35

Question:5 
# Returning Multiple Values
# Predict the output:

# def calculate(number):
#     return number + 5, number * 2


# first, second = calculate(10)

# print(first)
# print(second)
# print(first + second)

Answer:5 
#15
#20
#35 

Question:6 
# Calling a Function More Than Once
# Predict the output:

# def get_price(price, quantity):
#     return price * quantity


# bill_1 = get_price(50, 3)
# bill_2 = get_price(20, 4)

# print("Bill 1:", bill_1)
# print("Bill 2:", bill_2)
# print("Total:", bill_1 + bill_2)

Answer:6 
# 150
# 80

Question:7 
# Function Call Inside Another Function Call
# Predict the output:

# def add(a, b):
#     return a + b


# def double(number):
#     return number * 2


# answer = double(add(5, 3))
# print(answer)

Answer:7 
# 16

Question:8 
# Returning Two Calculated Values
# Predict the output:

# def rectangle(length, breadth):
#     area = length * breadth
#     perimeter = 2 * (length + breadth)
#     return area, perimeter


# a, p = rectangle(6, 4)
# print("Area:", a)
# print("Perimeter:", p)

Answer:8 
# Area : 24 
# Perimeter : 20 

Question:9 
# Using the Same Returned Value Twice
# Predict the output:

# def get_discount(price):
#     return price * 10 / 100


# discount = get_discount(500)
# final_price = 500 - discount


# print("Discount:", discount)
# print("Final price:", final_price)
# print("Double discount:", discount * 2)

Answer:9 
# Discount : 50
# Final price : 450
# Double discount:100

Question:10 
# Difference Between Print and Return
# Predict the output:

# def first_function(number):
#     print(number * 2)


# def second_function(number):
#     return number * 2


# result_1 = first_function(6)
# result_2 = second_function(6)

# print("First result:", result_1)
# print("Second result:", result_2)

Answer:10 
# 12 
# First result: 12 
# Second result : 12 


Question:11 
# Using a Default Argument
# Predict the output:

# def greet(name, message="Welcome"):
#     print(message, name)


# greet("Rohan")
# greet("Meera", "Good Morning")

Answer:11 
# Welcome Rohan
# Good Morning Meera


Question:12 
# Default Value Is Used Only When an Argument Is Not Supplied
# Predict the output:

# def calculate_bill(units, rate=5):
#     return units * rate


# print(calculate_bill(10))
# print(calculate_bill(10, 8))
# print(calculate_bill(5))

Answer:12 
# 50
# 80 
# 25 

Question:13 
# Multiple Default Parameters
# Predict the output:

# def calculate_salary(basic, bonus=1000, deduction=500):
#     return basic + bonus - deduction


# print(calculate_salary(20000))
# print(calculate_salary(20000, 3000))
# print(calculate_salary(20000, 3000, 1000))

Answer:13 
#20500
#22500
#22000

Question:14 
# Default Parameter and Returned Value
# Predict the output:

# def calculate_total(price, quantity=2):
#     total = price * quantity
#     return total


# amount = calculate_total(150)
# print(amount)

# amount = calculate_total(150, 4)
# print(amount)

Answer:14 
# 300 
# 600


Question:15 
#  Default Parameters with a String
# Predict the output:

# def make_message(name, course="Python", institute="ABC College"):
#     return name + " is learning " + course + " at " + institute


# print(make_message("Asha"))
# print(make_message("Kabir", "Java"))
# print(make_message("Neha", "C++", "XYZ Institute"))

Answer:15 
# Asha is learning Python at ABC College
# Kabir is learning Java at ABC College
# Neha is learning C++ at XYZ Institute

Question:16 
# Passing Arguments by Keyword
# Predict the output:

# def student(name, age, course):
#     print(name)
#     print(age)
#     print(course)


# student(age=18, course="B.Tech", name="Arjun")

Answer:16 
# Arjun
# 18 
# B.Tech

Question:17 
# Keyword Arguments in a Different Order
# Predict the output:

# def calculate(a, b, c):
#     return a + b * c


# print(calculate(c=4, a=2, b=3))
# print(calculate(b=5, c=2, a=10))

Answer:17 
#14 
#20

Question:18 
#  Keyword Arguments with Return Values
# Predict the output:

# def calculate_amount(price, quantity, discount):
#     total = price * quantity
#     return total - discount


# amount = calculate_amount(discount=50, quantity=3, price=200)
# print("Payable amount:", amount)

Answer:18 
#550

Question:19 
# Positional Arguments with a Default Parameter
# Predict the output:

# def order(item, quantity=1, price=100):
#     return quantity * price


# print(order("Pen"))
# print(order("Notebook", 3))
# print(order("Bag", 2, 500))

Answer:19 
# 100
# 300
# 1000

Question:20 
# Positional and Keyword Arguments Together
# Predict the output:

# def introduce(name, age, city):
#     print(name, "is", age, "years old and lives in", city)


# introduce("Rahul", city="Ahmedabad", age=19)

Answer:20 
# Rahul is 19 year old and lives in Ahmedabad
















































































































































































