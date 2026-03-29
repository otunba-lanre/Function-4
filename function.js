let books = {
    title: 'The Becoming Room',
    description: 'A true life story',
    numberOfPages: 150,
    author: 'Ayoola Oluwaseun',
    reading: true,

    toggleReadingStatus: function () {
        this.reading = !this.reading;
        console.log(this.reading);
    }
};

books.toggleReadingStatus()
books.toggleReadingStatus()