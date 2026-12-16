Question:1 
# First and Last Item
# Problem statement: Given a list of numbers, print its first and last items using indexing.
# arr = []
# num = int(input("How much elements you want to add :"))

# for i in range(num):
#     items = input("Enter items : ")
#     arr.append(items)

# print(f"First : {arr[0]}")
# print(f"Last : {arr[num-1]}")


Question:2 

# bank_accounts=[]

# for i in range(0,5):
#     customer=list(map(int , input("Enter amount := ").split(",")))
#     bank_accounts . append (customer)
# print(bank_accounts)   

# lists = input("Enter which are you want to add : ").split(",")

# # @@@@@@@@@@@@@@@ other method
# series = list(map(lambda n : n,input().split(",")))
# print(series[-2])




# arr = []
# num = int(input("How much elements you want to add :"))

# for i in range(num):
#     items = input("Enter items : ")
#     arr.append(items)

# position = int(input("Enter position where you want to add : "))
# updatemark = int(input("Enter marks :"))

# arr[position]=updatemark

# print(arr)


Question:3 
# Problem statement: Given a list of numbers, use slicing to print its first three items.

# arr = []
# num = int(input("How much elements you want to add :"))

# for i in range(num):
#     items = int(input("Enter items : "))
#     arr.append(items)


# print(arr[:3])


Question:4
# Pick Every Second Number
# arr = []
# num = int(input("How much elements you want to add :"))

# for i in range(num):
#     items = int(input("Enter items : "))
#     arr.append(items)

# result = list(filter(lambda n : n if arr.index(n)%2==0 else "",arr))

# print(result)

Question:5
# Problem statement: Given two lists of numbers, add all items from the second list to the first using extend().


# lists = []
# series = []
# num = int(input("How much elements you want to add :"))
# for i in range(num):
#     items = int(input("ENter items :"))
#     lists.append(items)

# nums = int(input("in secod list :"))
# for j in range(nums):
#     item = int(input("Enter item :"))
#     series.append(item)
# lists.extend(series)
# print(lists)


Question:6 
# Problem statement: A nested list holds two rows of numbers. Print the number in the second row and first column.
Answer:6 
# result = list(map(lambda p : p,[list(map(lambda n : int(n) , input("Enter first :").split(","))),list(map(lambda q: int(q),input("Enter second :").split(",")))]))
# print(result[1][0])


Question:7 

n = int(input("Enter an intiger : "))
j = int(input("ENter an intiger : "))

b = []
c = []



for j in range(n):
    d = list(map(lambda e : int(e),input("first:").split(",")))
    b.append(d)


for i in range(j+1):
    k = list(map(lambda l:int(l),input("second:").split(",")))
    c.append(k)

print(b)
print(c)
print(b+c)











