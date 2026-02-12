#შექმენით dictionary მაგ. მოსწავლეზე (სახელი, გვარი, ასაკი, საგანი)
student = {
    "first_name": "გიორგი",
    "last_name": "სულაკაური",
    "age": 16,
    "subject": "მათემატიკა"
}

#for ლუპით დაბეჭდეთ ყველა key
for key in student:
    print(key)

#for ლუპით დაბეჭდეთ ყველა value
for value in student.values():
    print(value)

#შეცვალეთ ასაკი
student["age"] = 17

#წაშალეთ საგანი
del student["subject"]

#სრულად გაასუფთავეთ dictionary
student.clear()

#pop()-ით წაშალეთ გვარი
student.pop("last_name", None)

#რა არის key
# key არის dictionary-ის ის ელემენტი, რომელიც გამოიყენება კონკრეტული value-ის მისაღებად.

#რა არის value
# value არის dictionary-ის ის ელემენტი, რომელიც დაკავშირებულია კონკრეტულ key-თან და შეიცავს ინფორმაციას.

#რა განსხვავებაა dictionary-ს და list-ს შორის
