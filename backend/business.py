def get_data():
    with open("names.txt", "r") as file:
        names = file.readlines()
    return [name.strip() for name in names] 