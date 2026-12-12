# Section A: Lambda Functions
# Q1. Greeting Message
# Create a lambda function named greet that takes no arguments and returns "Welcome to Python".
Answer:1
# fun = lambda : "welcome to Python"
# print(fun())

Question:2 
# Square of a Number
# Create a lambda function named square that accepts one number and returns its square.
Answer:2 
# square = lambda n : n**2
# print(square(5))

Question:3
# Find the Smaller Number
# Create a lambda function named smallest that accepts two numbers and returns the smaller number. Use a conditional expression.
Answer:3 
# smallest = lambda a,b : a if a>b else b
# print(smallest(5,8))

Question:4 
# Sort Numbers in Ascending Order
# Use sorted() to arrange these numbers in ascending order.
Answer:4
# numbers = [8, 3, 6, 1, 9, 2]
# Answer:4 
# result = sorted(numbers)
# print(result)

Question:5 
# Sort Characters of a String
# Use sorted() to arrange the characters of the string in alphabetical order.
Answer:5
# word = "banana"
# result = list(sorted(word))
# print(result)

Question:6 
# Sort Numbers by Their Last Digit
# Sort the numbers according to their last digit in ascending order. Use sorted() with key and a lambda function.
# numbers = [42, 15, 31, 28, 53, 14]
Answer:6 
# result = sorted(numbers, key=lambda n: n%10)
# print(result)

Question:7 
# Sort Words by Their Length
# Sort words from shortest to longest. If two words have the same length, preserve their original relative order.
Answer:7
# words = ["elephant", "cat", "tiger", "ox", "lion"]
# Answer:7 
# result = sorted(words, key= lambda n:len(n))
# print(result)

Question:8 
# Convert a String into Uppercase
# Use map() and a lambda function to convert every character to uppercase. Use "".join() to combine the characters.
Answer:8
# word = "hello"
# result = map(lambda ch: ch.upper(),word)
# print("".join(result))

Question:9 
# Add 10 to Every Number
# Use map() and a lambda function to add 10 to every number.
Answer:9
# numbers = [5, 12, 20, 7]
# result = list(map(lambda n : n+10 , numbers))
# print(result)

Question:10 
# Convert Numbers into Strings and Join Them
# Use map() to convert every number into a string. Then use "-".join() to combine the values.
# numbers = [10, 20, 30, 40]
# result = list(map(lambda n : str(n), numbers))
# print("-".join(result))


Question:11 
# Join Characters with a Separator
# Use join() to place an underscore (_) between every character.
Answer:11
# word = "CODE"
# result = list(map(lambda ch : ch, word))
# print("_".join(result))

Question:12
# Convert Every Word into Uppercase
# Use map() and a lambda function to convert every word into uppercase.
Answer:12 
# words = ["apple", "banana", "mango"]
# result = list(map(lambda ch : ch.upper(), words))
# print(result)

Question:13 
# Find the Length of Every Word
# Use map() and a lambda function to create a list containing the length of each word.
Answer:13
# words = ["cat", "elephant", "dog", "tiger"]
# result = list(map(lambda n: len(n),words))
# print(result)

# Section D: filter() with lambda

Question:14 
# Filter Vowels from a String
# word = "education"
Answer:14 
# result = list(filter(lambda ch : ch if ch in "aeiou" else "" ,word))
# print("".join(result))

Question:15 
# Filter Even Numbers
# Use filter() and a lambda function to extract only even numbers.
# numbers = [11, 20, 15, 8, 7, 14, 9, 6]

# Answer:15 
# result = list((filter(lambda n : n%2==0,numbers)))
# print(result)

Question:16 
# Filter Words Starting with a Vowel
# Use filter() and a lambda function to select words that start with a vowel.
# words = ["apple", "banana", "orange", "grapes", "umbrella", "kiwi"]

Answer:16
# result = list(filter(lambda text: text[0] in "aeiou",words))
# print(result)

Question:17 
# Filter Numbers Greater Than 50
# Use filter() and a lambda function to select numbers greater than 50.
# numbers = [12, 75, 50, 91, 34, 60, 49]
# Answer:17 
# result = list(filter(lambda n: n>50,numbers))
# print(result)


Question:18 
# Filter Words with More Than Four Characters
# Use filter() and a lambda function to select words whose length is greater than 4.
Answer:18
# words = ["pen", "apple", "book", "orange", "sun", "grapes"]

# result = list(filter(lambda text : len(text)>4,words))
# print(result)

Question:19 
# Section E: Combining filter(), map() and join()
# Filter and Join Numbers
Answer:19
# numbers = [5, 12, 8, 25, 10, 31, 7, 16]
# new_list = list(filter(lambda n:n>10 ,numbers))
# new_list1 = list(map(lambda ch:str(ch),new_list))
# print(",".join(new_list1))

Question:20
# Convert Only Even Numbers into Strings
# Use filter() to select even numbers.
# Use map() to convert those numbers into strings.
# Use "-".join() to combine them.
# numbers = [3, 8, 11, 14, 5, 20, 7, 22]
# Answer:20 
# result1 = list(filter(lambda n:n%2==0,numbers))
# result2 = list(map(lambda ch : str(ch),result1))
# print("_".join(result2))
















