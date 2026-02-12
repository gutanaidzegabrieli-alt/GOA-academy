#პირიქით, მიიღებთ სიას, ყველა ელემენტი იქნება დიდი ასოებით დაწერილი, უნდა გააერთიანოთ და შემდეგ ყველა ასო პატარა ასოდ გარდაქმნათ.

def transform_and_join(input_list):
    uppercased = [element.upper() for element in input_list]
    joined_string = ''.join(uppercased)
    lowercased = joined_string.lower()
    return lowercased
result = transform_and_join(['Hello', 'WORLD', 'PyThOn'])
print(result)  