const word = "Clean Code";
let tempWord = "";
let textWritten = false;

function writeWord(callFunction) 
{
    if (!textWritten) 
    {
        for (let i = 0; i <= word.length; i++) {
            setTimeout(() => 
            {
                tempWord += word.charAt(i);
                document.getElementById("output").innerText = tempWord;

                if (tempWord.length === word.length) 
                {
                    textWritten = true;
                    callFunction();
                }
            }, 500 * i); 
        }
    }
}

function deleteWord() 
{
    if (textWritten) 
    {
        for (let i = word.length; i >= 0; i--) {
            setTimeout(() => 
            {
                tempWord = tempWord.substring(0, i);
                document.getElementById("output").innerText = tempWord;
                if (tempWord.length === 0) 
                {
                    textWritten = false; 
                    tempWord = ""
                }
            }, 500 * (word.length - i)); 
        }
    }
}


writeWord(deleteWord)

//nem loopool mert idk