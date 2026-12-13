# Topic 1: Membership Operator (in)
Question:1 
# Membership in a String
text = "python"

# print("p" in text)
# print("P" in text)
# print("tho" in text)
# print("java" in text)

Answer:1 
# True
# False
# True
# False

Question:2 
# Membership in a List
numbers = [10, 20, 30, 40, 50]
# print(10 in numbers)
# print(25 in numbers)
# print(50 in numbers)
# print(10 not in numbers)

Answer:2 
# True
# False
# True
# False

Question:3 
# opic 2: Concatenation (+)
# String Concatenation
# a = "Good"
# b = "Morning"

# print(a + b)
# print(a + " " + b)
Answer:3 
# GoodMorning
# Good Morning

Question:4 
# List Concatenation
# first = [1, 2]
# second = [3, 4]

# result = first + second

# print(result)
# print(first)
# print(second)


# Topic 3: append() Method
Question:5 
# numbers = []

# numbers.append(10)
# numbers.append(20)
# numbers.append(30)

# print(numbers)
# print(len(numbers))
Answer:5 
# [10, 20, 30]
# 3

Question:6 
# Append Different Data Types
# details = []

# details.append("Aarav")
# details.append(18)
# details.append(True)
# details.append(75.5)

# print(details)
# print(type(details[1]))
# print(type(details[2]))

Answer:6 
# ['Aarav', 18, True, 75.5]
# <class 'int'>
# <class 'bool'>

Question:7 
# Topic 4: Assignment and Reference Behaviour
#  Assigning One Integer Variable to Another
# a = 10
# b = a

# b += 1

# print(a)
# print(b)
Answer:7 
# 10
# 11

Question:8 
# Two Variables Referencing the Same List
# first = [1, 2, 3]
# second = first

# second += [4]

# print(first)
# print(second)
# print(first is second)
Answer:8
# [1, 2, 3, 4]
# [1, 2, 3, 4]
# True

Question:9 
# Changing a Shared List Using append()
# first = [5, 10, 15]
# second = first

# second.append(20)

# print(first)
# print(second)
# print(id(first) == id(second))
Answer:9
# [5, 10, 15, 20]
# [5, 10, 15, 20]
# True

Question:10 
# Creating a Shallow Copy Using copy()
# first = [1, 2, 3]
# second = first.copy()

# second.append(4)

# print(first)
# print(second)
# print(first is second)
# print(first == second)
Answer:10 
# [1, 2, 3]
# [1, 2, 3, 4]
# False
# False

Question:11
# Copying a List and Comparing Object IDs
# first = ["red", "green", "blue"]
# second = first.copy

# print(first == second)
# print(first is second)
# print(id(first) == id(second))
Answer:11 
# False
# False
# False

Question:12 
# Topic 5: insert() Method
# numbers = [10, 30, 40]

# numbers.insert(1, 20)
# numbers.insert(0, 5)

# print(numbers)
Answer:12 
# [5, 10, 20, 30, 40]


Question:13 
# Insert Using an Index Beyond the List Length
# numbers = [0, 1]

# numbers.insert(5, 2)

# print(numbers)
# print(numbers[2])
ANswer:14
# [0, 1, 2]
# 2

Question:15 
# Extend with a Nested List
# numbers = []

# numbers.extend([1, 2])
# numbers.extend([[3, 4]])

# print(numbers)
# print(len(numbers))
# print(numbers[2])
Answer:15 
# [1, 2, [3, 4]]
# 3
# [3, 4]

Question:16 
# 16. pop() Without an Index
# numbers = [10, 20, 30, 40]

# removed = numbers.pop()

# print(numbers)
# print(removed)
Answer:16 
# [10, 20, 30]
# 40

Question:17 
# pop() with an Index
# numbers = [10, 20, 30, 40, 50]

# removed = numbers.pop(2)

# print(numbers)
# print(removed)
Answer:17 
# [10, 20, 40, 50]
# 30

Question:18 
# remove() Deletes the First Matching Value
# numbers = [1, 2, 2, 3, 2, 4]

# numbers.remove(2)

# print(numbers)
# print(numbers.count(2))
Answer:18 
# [1, 2, 3, 2, 4]
# 2

Question:19 
# Delete an Element Using del
# numbers = [10, 20, 30, 40, 50]

# del numbers[1]

# print(numbers)
Answer:19 
# [10, 30, 40, 50]







