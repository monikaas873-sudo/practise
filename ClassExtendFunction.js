function greetings(message)
{
    return class{
        display()
        {
            console.log(`${message}`)
        }
    }
}
class JavaScriptBatch extends greetings("Welcome to world of javascript")
{

}
js=new JavaScriptBatch();
js.display()

//class can inherit the function