
function task1()
{
    const ele = document.getElementById('hw');
    ele.textContent = "Bye World";
}

function task2()
{
    const btn = document.getElementById('count');
   let c = btn.textContent ;
   btn.textContent = ++c;
}

 

function task6()
{
    let n = document.getElementById('name').value
    let l = n.length
    document.getElementById('out').textContent = l
}

function task7()
{
  const i = document.getElementById('pwd');

  if(i.type=="password")
  {
    i.type = "text"
  }
  else
  {
    i.type = "password"
  }
}

 