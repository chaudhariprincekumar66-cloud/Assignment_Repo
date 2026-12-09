Question:1 
# Predict the output
# def show(n):
#     if n == 0:
#         print("Stop")
#         return

#     print(n)
#     show(n - 1)
#     print(n)

# show(2)
Answer:1 
#2
#1
#stop
#1
#2

Question:2 
# Find the base case
# In this function, identify the base case and explain why it stops recursion.
# def total(n):
#     if n == 0: # these is base case when n = 0 condition meet and function call find return and stop exicution function calling again.
#         return 0

#     return n + total(n - 1)

Question:3 
# Find the bug
# Explain why this function does not reach its base case when called with count(2). Rewrite the incorrect line.
# def count(n):
#     if n == 0:
#         return

#     count(n + 1)
# Answer:3 
# def count(n):
#     if n == 0:
#         return

#     count(n + 1) # because n updated with one add after every exicution and n start with 2 therefore it never hit if condition.


Question:4 
# Print or return?
# What does this function return when called as answer(3)? Explain why.
# def answer(n):
#     if n == 0:
#         return 0

#     n + answer(n - 1)

# print(answer(3))

Answer:4 
#     n + answer(n - 1)
#     ~~^~~~~~~~~~~~~~~
# TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'
# it give error because when answer(3) function calling it not return value to answer(3).


Question:5 
# Count down
# Write countdown(n) that prints every integer from n down to 1, then prints "Done!".

# Constraint: n is a non-negative integer.

Answer:5 
# def function(n):
#     if n == 0:
#         return 
#     print(n)
#     function(n-1)
    
# function(6)
# print("Done!")


Question:6 
# Count up
# Write count_up(n) that prints numbers from 1 through n in ascending order.
Answer:6 
# N = int(input("Enter intiger = "))
# def count_up(n):
#     if n == N+1:
#         return
#     print(n)
#     count_up(n+1)

# count_up(1)

Question:7 
# Sum from 1 to n
# Write sum_to(n) that returns the sum of all integers from 1 through n.

Answer:7
# def sum_to(n):
#     if n == 0:
#         return 0
#     return n + sum_to(n-1)

# print(sum_to(5))


Question:8 
#  Factorial
# Write factorial(n) that returns n!.
Answer:8
# def factorial(n):
#     if n ==0:
#         return 1
#     return n*factorial(n-1)

# print(factorial(2))


Question:9 
# Sum of digits
# Write digit_sum(n) that returns the sum of the digits of a non-negative integer.
Answer:9
# def digit_sum(n):
    
#     if n == 0:
#         return 0
#     return n%10 + digit_sum(n//10)

# print(digit_sum(55642))

Question:10 
# Power
# Write power(base, exponent) that returns base raised to exponent.
Answer:10
# def power(base,exponent):
#     if exponent == 0:
#         return 1
#     return base*power(base,exponent-1)

# print(power(5,4))


Question:11 
# Count digits
# Write count_digits(n) that returns the number of digits in a non-negative integer.
Answer:11 
# N = int(input("Enter an intiger = "))
# if N == 0:
#         N = N +1
# p = 0
# def count_digits(n):
            
#             global p 
#             if n == 0:
#                 return 1
#             p =  p + 1

#             count_digits(n//10)
    

# count_digits(N)
# print(p)

Question:12
# Reverse a number as a string
# Write reverse_text(text) that returns the characters of a string in reverse order using recursion.

# N = input("Enter text = ")
# p = len(N)

# def reverse_text(text):
#     global p
#     if p == 0:
#         return ""
#     p = p - 1
#     return text[p] + reverse_text(text[:p+1])
  

# print(reverse_text(N))


Question:13 
# Fibonacci number
# Write fibonacci(n) that returns the nth Fibonacci number using these definitions:

# fibonacci(0) = 0
# fibonacci(1) = 1
# Otherwise, fibonacci(n) = fibonacci(n - 1) + fibonacci(n - 2)
Answer:13 
# def fib(n):
#     if n==0:
#         return 0
#     if n ==1 :
#         return 1
#     return fib(n-1) + fib(n-2)
# print(fib(4))

   
Question:14 
# Find the maximum digit
# Write max_digit(n) that returns the largest digit in a non-negative integer.
Answer:14 
# highest = 0
# def max_digit(n):
#     global highest
#     if n == 0:
#         return
    
#     if highest< n%10:
#         highest = n%10
#     max_digit(n//10)

# max_digit(15264255)
# print(highest)


Question:15 
# Trace the return values
# Without running the code, write the value returned by mystery(4) and show the return calculation.

# def mystery(n):
#     if n <= 1:
#         return n

#     return mystery(n - 1) + mystery(n - 2)
# mystery(4)
# mystery(0)
# mystery(1)
# mystery(2)

# Also state the values returned by mystery(0), mystery(1), and mystery(2).
Answer:15
# no output 

Question:16 
# Fix the factorial
# This function gives the wrong result for factorial(0). Fix the base case.
Answer:16 

# def factorial(n):
#     if n == 0:
#         return 1

#     return n * factorial(n - 1)


# print(factorial(0))

Question:17 
# Make progress
# The function below never changes n. Rewrite it so it counts down to 0 and stops.
# def stop_at_zero(n):
#     if n == 0:
#         return
#     print(n)
#     stop_at_zero(n-1)

# stop_at_zero(5)


Question:18
# State the limitation
# Explain what may happen if a recursive function makes too many nested calls. Name the Python error that can occur. Give one reason a loop may be a better choice for a very large counting task.


# %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% #
# Intermediate Recursion Assignments (Python)


# Intermediate Recursion Assignments (Python) #############################################
# Sum of Digits at Even Positions
Question:1 
# Write a recursive function that accepts a positive integer and returns the sum of the digits at even positions, counting positions from the rightmost digit as position 1.
Answer:1
# p = 1
# def Evenposition(n):
#     global p
#     if n == 0:
#         return 0
#     if p%2 ==0:
#         p+=1
#         return n%10 + Evenposition(n//10)

#     else:
#         p+=1
#         return Evenposition(n//10)
        
# print(Evenposition(456892))


Question:2 

#  Reverse a Number Without Converting It to a String

# Write a recursive function that accepts a positive integer and returns the number with its digits in reverse order. Do not convert the number into a string.
Answer:2 
# def reverse(n):
#     if n == 0:
#         return ""
#     return str(n%10) + reverse(n//10)

# print(reverse(7284562))


Question:3 
# Check Whether a String Is a Palindrome
# Write a recursive function that accepts a string and returns whether it reads the same forward and backward. The function must compare characters recursively without using loops or slicing.
Answer:3 
# t = input("Enter text = ")
# original = t
# q = ""
# p = len(t)
# def palindrone(text):
#     global q
#     global p
#     p = p - 1
#     if p == -1:
#         return ""
#     q = q + text[-1]
#     palindrone(text[:p])

# palindrone(t)
# if q == original:
#     print("Palindrone number")
# else:
#     print("Not a palindrone number")

Question:4 
# Count a Character in a String
# Write a recursive function that accepts a string and a character. Return how many times that character appears in the string. Treat uppercase and lowercase characters as different.
Answer:4 
# string = input("ENter an string = ")
# chrr = input("Enter chector which you find out = ")

# count = 0
# p = len(string)+1
# def charecterCount(text,charecter):
#     global p 
#     global count
    
#     if p == 0 :
#         return
#     if charecter == text[-1]:
#         count = count+1
#     p = p -1

#     charecterCount(text[:p],charecter)
    
# charecterCount(string,chrr)
# print(count)


Question:5 
# Find the Greatest Common Divisor
# Write a recursive function that accepts two positive integers and returns their greatest common divisor (GCD). Do not use built-in GCD functions.
Answer:5 
# num1 = int(input("Enter an intiger = "))
# num2 = int(input("enter an intiger = "))

# if num1>num2:
#     p = num2
#     def GCD(n1,n2):
#         global p 
#         p = p - 1
#         if n1%p==0 and n2%p==0:
#             print(f"GCD of {num1} and {num2} is {p} " )
#             return
#         GCD(n1,n2)
#     GCD(num1,num2)
# else:
#     p = num1
#     def GCD(n1,n2):
#         global p 
#         p = p - 1
#         if n1%p==0 and n2%p==0:
#             print(f"GCD of {num1} and {num2} is {p} " )
#             return
#         GCD(n1,n2)
#     GCD(num1,num2)

    
Question:6 
# Check Whether a Number Is a Prime Number
# Write a recursive function that accepts an integer greater than 1 and checks whether it is prime. Use recursion to test possible divisors. Do not use loops.
Answer:6 
def is_prime(n, divisor=2):
  if divisor*divisor > n:
    return True


  if n % divisor == 0:
    return False


  return is_prime(n, divisor + 1)



print(is_prime(29)) 
print(is_prime(15))  

















