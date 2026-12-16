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

Question:20 
# Delete a Slice Using del
# numbers = [10, 20, 30, 40, 50, 60]

# del numbers[1:4]

# print(numbers)
Answer:20 
# [10, 50, 60]

Question:21 
# Clear All Elements
# numbers = [1, 2, 3, 4]

# numbers.clear()

# print(numbers)
# print(len(numbers))
Answer:21 
# []
# 0

Question:22 
# index() and count() Methods
# Find an Element's Index
# numbers = [10, 20, 30, 20, 40]
# print(numbers.index(20))
# print(numbers.index(40))
Answer:22
# 1
# 4

Question:23
# Count Repeated Elements
# numbers = [1, 2, 3, 3, 3, 4, 4, 5]

# print(numbers.count(3))
# print(numbers.count(4))
# print(numbers.count(7))
ANswer:23
# 3
# 2
# 0

Question:24 
# sort() and reverse() Methods
# Sort Numbers and Strings
# numbers = [20, 10, 5, 10, 13, 34]

# numbers.sort()

# print(numbers)

# words = ["ball", "apple", "cat"]
# words.sort()

# print(words)
Answer:24
# [5, 10, 10, 13, 20, 34]
# ['apple', 'ball', 'cat']

Question:25 
# Difference Between sort() and reverse()
# first = [5, 2, 8, 1]

# first.sort()
# print(first)

# first.reverse()
# print(first)

# second = [5, 2, 8, 1]
# second.reverse()
# print(second)

Answer:25 
# [1, 2, 5, 8]
# [8, 5, 2, 1]
# [1, 8, 2, 5]

Question:26 
# Section B -- Statement-Based Programming
# Topic 1: Membership Operator (in)
# Search for a Character in a String
# Take a string and a single character from the user. Check whether the character is present in the string using the in operator.
Answer:26 
# word = input("ENter a word : ")
# char = input("Enter a charector : ")
# if char in word:
#     print(f"{char} is present in programming")
# else:
#     print(f"{char} is not present in programming")

Question:27 
# Check Whether a Number Exists in a List
# Use the given list:
numbers = [12, 25, 38, 45, 50, 63]

# Take a number from the user and check whether it exists in the list using in.
Answer:27 
# num = int(input("ENter an intiger : "))
# if num in numbers:
#     print(f"{num} is present in numbers")
# else:
#     print(f"{num} is not present in numbers")


Question:28 
# Join Two Strings
# Take the first name and last name from the user. Join them with a space using the + operator.
Answer:28
# first_name = "Prince"
# last_name = "kumar"
# print(first_name+" "+last_name)


Question:29 
# Combine Two Lists
# first = [10, 20, 30]
# second = [40, 50, 60]

Answer:29 
# print(first+second)

Question:30 
# append() Method and User Input
# p = []
# studentsNumber = int(input("Enter how many students you want to add : "))
# for i in range(studentsNumber):
#     name = input("Enter student name :")
#     p.append(name)
# print(f"Student names: {p}")


Question:31 
# n = int(input("How many numbes you want to take? : "))
# original = []
# even= []
# for i in range(1,n+1):
#     num = int(input("Enter which is number you want to add ? :"))
#     original.append(num)
#     if num%2 == 0:
#         even.append(num)
    
# print(f"original list : {original}")
# print(f"Even numbers : {even}")


Question:32 
# Observe Changes Through Two References

Answer:32

# first = [10, 20, 30]
# second = first
# second.append(40)

# print(f"First list : {first}")
# print(f"Second list : {second}")
# print(f"Same object : {first is second}")

Question:33 
# Create an Independent Copy
original = [2, 4, 6, 8]
# Create a copy using copy(). Append 10 to the copied list. Display both lists and compare their IDs.
Answer:33 
# dublicate = original.copy()
# dublicate.append(10)

# print(f"First list : {original}")
# print(f"Second list : {dublicate}")
# print(f"Same object : {original is dublicate}")


Question:34 
# Observe Shallow Copy with a Nested List
# Given:
Answer:34
# original = [[1, 2], [3, 4]]
# copied = original.copy()
# copied[0].append(5)
# print(f"original : {original}")
# print(f"copied : {copied}")


Question:35 
# insert() Method
# Insert an Element at a Given Position
# numbers = [10, 20, 40, 50]
# Take a number and an index from the user. Insert the number at the given position using insert().
# number = int(input("Enter a number :"))
# index = int(input("Enter index where you want to add number : "))

# numbers.insert(index,number)
# print(f"Updated list : {numbers}")




Question:36 
# Insert an Element at the Beginning
# Given:
# names = ["Riya", "Aman", "Karan"]
# name = input("ENter name : ")
# names.insert(0,name)
# print(f"Updated names : {names}")


# Extend One List with Another
Question:37 
# Given:
# morning_batch = ["Aarav", "Riya", "Kabir"]
# evening_batch = ["Meera", "Dev"]

Answer:37 
# morning_batch.extend(evening_batch)
# print(morning_batch)


Question:38 
# Extend a List with Multiple Values
# Start with an empty list. Extend it first with [10, 20] and then with [30, 40, 50]. Display the final list and its length.
Answer:38 
# Empty = []
# first = [10, 20]
# second = [30, 40, 50]
# Empty.extend(first)
# Empty.extend(second)
# print(f"Final list : {Empty}")
# print(f"Length : {len(Empty)}")


Question:39 
# pop() and remove() Methods
# Remove the Last Element Using pop()
# numbers = [10, 20, 30, 40, 50]
# Remove the last element using pop(). Display the updated list and the removed value.
# element = numbers.pop()
# print(numbers)
# print(element)



Question:40 
# Remove an Element at a Given Index
# numbers = [5, 10, 15, 20, 25, 30]
# Take an index from the user. Remove the element at that index using pop(). Display the removed element and updated list.
Answer:40 
# index = int(input("ENter index : "))
# Remove_element = numbers.pop(index)
# print(f"Removed value : {Remove_element}")
# print(f"Updated kist : {numbers}")


Question:41
# numbers = [10, 20, 30, 20, 40, 20]
# number = int(input("which is number that you want to remove : "))
# numbers.remove(number)
# print(numbers)

Question:42
# del and clear()
# Delete an Element and a Slice
# numbers = [10, 20, 30, 40, 50, 60, 70]
# Perform the following operations in order: 1. Delete the element at index 1. 2. Delete the slice from index 2 to index 4 (excluding index 4). 3. Display the final list.

Answer:42
# numbers.del(1)
# numbers.del(2,4)
# print(numbers)

Question:43
# Delete an Element and a Slice
# Given:
numbers = [10, 20, 30, 40, 50, 60, 70]
# Perform the following operations in order: 1. Delete the element at index 1. 2. Delete the slice from index 2 to index 4 (excluding index 4). 3. Display the final list.
Answer:43 
# del numbers[1]
# del numbers[2:4]
# print(numbers)

Question:44
# Clear a List
# Given:
# subjects = ["Python", "Maths", "English", "Physics"]
Answer:44
# subjects.clear()
# print(subjects)
# print(len(subjects))

# index() and count() Methods

Question:45 
# Find the First Position of a Value
# Given:
# numbers = [12, 25, 18, 25, 30, 25]
Answer:45 
# num = int(input("Enter number to search : "))
# print(f"First occurrence index : {numbers.index(num)}")

Question:46 
# Count Occurrences of a Number
# Given:
Answer:46
# numbers = [2, 4, 2, 6, 2, 8, 4, 10]
# num = int(input("Enter number : "))
# print(f"{num} occurs {numbers.count(num)} times.")

Question:47 
# Sort Numbers in Ascending and Descending Order
# Given:
# numbers = [45, 12, 78, 23, 9, 56]
# Display the list in ascending order. Then display it in descending order using sort() with the reverse argument.
Answer:47 
# numbers.sort()
# numbers.reverse()
# print(numbers)


Question:48 
# Sort Student Names Alphabetically
# Given:
# names = ["Rohan", "Aman", "Meera", "Karan", "Asha"]
# Sort the names alphabetically and display the result.
Answer:48
# names.sort()
# print("sorted names :",names)

Question:49 
# Reverse a List Without Sorting
numbers = [10, 30, 20, 50, 40]
# Use reverse() to reverse the list. Display the original order before reversing and the updated order after reversing.
Answer:49
# print("original order :",numbers)
# numbers.reverse()
# print("reverse order :",numbers)

Question:50
# Work with a 3 × 3 Matrix
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
# Complete all the following tasks:

    #1. Display the element at row index 0, column index 0.
    #2. Change the element at row index 0, column index 0 to 10.
    #3. Display the updated matrix.
    #4. Print every element of the matrix using nested for loops, with one element per line.

print(matrix[0][0])
matrix[0][0] = 10
print("Updated matrixes :",matrix) 

for i in range(len(matrix)):
    print(matrix[i][0])

for i in range(len(matrix)):
    for j in range(len(matrix[i])):
        print(matrix[i][j])



