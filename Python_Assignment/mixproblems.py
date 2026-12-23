Q:1
# Take a sentence as input. Find and print the number of unique words in the sentence.

# For this question, treat uppercase and lowercase versions of a word as the same word. You may assume that the sentence contains only words separated by single spaces and no punctuation.
Answer:1 
# text = input("Enter text for unique chacker : ").lower().split(" ")
# word = text
# print(len(word))


Q:2 
# A tuple contains a student's name, age, and city.

# Take these three values as input, create a tuple, and unpack the tuple into three variables. Print the values using separate labels.
Answer:2 
# text = tuple(input("Enter name , age and city : ").split(","))
# name,Age,City = text
# print("Name :",name)
# print("Age :",Age)
# print("City :",City)


Q:3
# Take two integers a and b as input. Swap their values without using a third variable.

# Print the values after swapping.
Answer:3 
# a = int(input())
# b = int(input())
# a,b = b,a

# print("a =",a)
# print("b =",b)

Q:4 
# Take n integers as input and store them in a tuple.

# Print the largest and smallest values.

Answer:4 
# num = int(input("Enter how many numbers you want to add : "))
# tuple = ()
# for i in range(num):
#     number = int(input("ENter internal number : "))
#     tuple +=(number,)

# print(f"Largest : {max(tuple)}")
# print(f"Smallest : {min(tuple)}")


Q:5
# Take n integers as input and store them in a tuple.

# Print:

# The first three elements.
# The last three elements.
# All elements except the first and last elements.
# You may assume that n is at least 5.

Answer:5
# num = int(input("Enter how many numbers you want to add : "))
# tuple = ()
# for i in range(num):
#     number = int(input("ENter internal number : "))
#     tuple +=(number,)

# print(f"First three : {tuple[0:3]}")
# print(f"Last three : {tuple[-1:-4:-1]}")
# print(f"Without first and last : {tuple[1:7]}")


Q:6
# num = int(input("Enter how many numbers you want to add : "))
# tuple = ()
# for i in range(num):
#     number = input("ENter internal number : ")
#     tuple +=(number,)

# Unique_list = []
# Unique_tuple = ()

# for i in range(num):
#     if tuple[i] not in Unique_list:
#         Unique_list.append(tuple[i])
#     if tuple[i] not in Unique_tuple:
#         Unique_tuple += (tuple[i],)

# print(f"Unique list : {Unique_list}")
# print(f"Unique tuple : {Unique_tuple}")


Q:7

# num = int(input("Enter how many numbers you want to add : "))
# my_list = []
# for i in range(num):
#     number = int(input("ENter internal number : "))
#     my_list.append(number)


# my_set = sorted(set(my_list))

# if len(my_set) <=1:
#     print("Not Possible")
# else:
#     print("Second highest number is",my_set[-2])


Q:8
# You are given a dictionary containing a student's name, age, and a nested dictionary named address. Create a shallow copy using copy(). Change the age in the copied dictionary and change the city inside its nested dictionary. Print both dictionaries.

Answer:8
# my_dicts = {'name': 'Aman', 'age': 19, 'address': {'city': 'Delhi'}}
# import copy
# new_dicts = copy.deepcopy(my_dicts)
# new_dicts['address']['city'] = "Mumbai"
# print(new_dicts)
# new_dicts['age'] = 20
# print(new_dicts)


Q:9
# You are given a tuple of subject names. Create a dictionary in which every subject is a key and every value is Not Started. Print the dictionary.

Answer:9
# num = int(input("Enter how many numbers you want to add : "))
# tuple = ()
# for i in range(num):
#     number = (input("ENter internal number : "))
#     tuple += (number,)

# new_dicts = dict.fromkeys(tuple,"Not Started")
# print(new_dicts)


Q:10
# You are given a dictionary containing a student's name and age. Use setdefault() to add the key city with the value Kalol if the key is missing. Print the value returned by setdefault() and then print the dictionary.

Answer:10
# num = int(input("Enter how many numbers of iteam want to add = "))
# my_dict = {}
# for i in range(num):
#     key,value = input(f"Enter {i+1} key_value pair=").split("-")
#     my_dict[key] = value

# my_dict = {"name": "Aman", "age": 19}


# # print(my_dict)
# my_dict1 = my_dict.setdefault("city","kalol")
# print(my_dict1)
# print(my_dict)


Q:11
# Calculate Dictionary Statistics
# You are given a dictionary containing students and their marks. Print:

# The number of students.
# The highest mark.
# The lowest mark.
# The total marks.
Answer:11
my_list = {'Aman': 85, 'Riya': 92, 'Karan': 78}
Highest_marks = max(my_list.values())
Lowest_marks = min(my_list.values())
total_marks = sum(my_list.values())
print("Highest marks :",Highest_marks)
print("Lowest marks :",Lowest_marks)
print("Total marks :",total_marks)











