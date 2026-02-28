
body
{
    font-family : Arial, sans-serif;
    margin: 20;
    background: #f4f6f9;
}


h1 
{
    text-align: center;
}

Container 
{
    max-width: 1000px;
    margin: auto;
    background: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(241, 239, 239, 0.1);
}

Input
{
    padding: 8px;
    margin: 5px;
}

button 
{
    padding: 8px , 15px;
    margin: 5px;
    cursor: pointer;
    border: none;
    border-radius: 5px;
}

Add-btn  {background: green; color: white; };
Reset-btn {background: red; color: white; };

Table
{
    width: 100%
    border-collapse: collapse;
    margin-top:20;
}

table, th, td 
{
    border: 1px solid #ddd;
}

th,td
{
    padding: 10px;
    text-align:center;
}

total-box 
{
    margin-top:20;
    text-align:right;
    font-size:18;
}

media(max-width :768);
{
    table, thead, tbody, th, td, tr 
    {
        display: block;
    }
};
