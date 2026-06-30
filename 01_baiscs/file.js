// For example, here we split “Hello World” into two alerts:
alert('hello'); alert('World')
//seperate lines statement to make more readeable
alert('hello');
alert('World')


//We recommend putting semicolons between statements even if they are separated by newlines. This rule is widely adopted by the community. Let’s note once again – it is possible to leave out semicolons most of the time. But it’s safer – especially for a beginner – to use them.
alert("Hello")
[1, 2].forEach(alert);
//here hello print first then shows error because here’s how t  he engine sees it:
alert("Hello")[1, 2].forEach(alert);


//comments
// ctrl+/ = singlr line comments
// ctrl+shift+/ = multiline comments


//"use strict" or 'use strict'
//this code works as the modern way
//use at the top of the script
alert("some code");
// "use strict" below is ignored--it must be at the top

"use strict";
// strict mode is not activated

//there is noway to cancel use strict
//once we enter strict mode,there is no going back


//should we use "use strict"
//Modern JavaScript supports “classes” and “modules” – advanced language structures (we’ll surely get to them), that enable use strict automatically. So we don’t need to add the "use strict" directive, if we use them.
//So, for now "use strict"; is a welcome guest at the top of your scripts. Later, when your code is all in classes and modules, you may omit it