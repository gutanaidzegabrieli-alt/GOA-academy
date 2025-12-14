#შექმენით ფუნქცია, სადაც პარამეტრი იქნება ასაკი, if statement-ის გამოყენებით, თუშექმენი ასაკი მეტია 18ზე გამოიტანეთ True, სხვა შემთხვევაში False

def age_check(age):
    if age > 18:
        return True
    else:
        return False
    
print(age_check(20))