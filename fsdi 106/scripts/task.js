//Task class to represent a task object and it properties
class Task{
   constructor(title, description, color, date, status, budget, createdBy){
    this.title = title;
    this.description = description;
    this.color = color;
    this.date = date;
    this.status = status;
    this.budget = budget;
    this.createdBy = createdBy;  
    this.id = null;
}
}