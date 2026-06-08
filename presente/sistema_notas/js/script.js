//definimos variables 
let promedioDeCalificaciones = 0 ;
let CantidadDealumnos = 0;
let materia = 'Introduccion a la programacion';
let calificacion = 0 ;
let sumaDeCalificaciones = 0;
let mayor = 0 ;
let menor = 20 ;
let aprobados = 0; 
let desaprobados = 0;
let Totaldealumnos = 0; 
continuar = true ; 

alert("⚠️ Bienvenido al sistema de notas.\nPor favor ingrese únicamente números válidos para que el programa funcione correctamente.Gracias ")
while(continuar){
//aplicamos el bucle do while para que se repita en caso si el usuario escribe algo vacio o simplemente 0

    do{  
         CantidadDealumnos = Number(prompt('porfavor ingrese la cantidad de alumnos del curso'));
         if ( CantidadDealumnos <= 0 ){
         alert('⚠️ No se pueden ingresar 0 alumnos, porfavor ingrese un numero valido ⚠️')
       }
    }while (CantidadDealumnos <= 0);

//Ahora aplicamos el bucle for para que se repita cuantas veces dependiendo la cantidad de alumnos que puso el usuario
//Y una variable acumulador para ir sumando valores poco a poco dentro de un bucle
    for (let i = 0; i < CantidadDealumnos ; i++ ){
        do{
            calificacion = Number(prompt(`🎓 Estudiante ${i + 1} de ${CantidadDealumnos} — ingresa su nota`));
            
             if (calificacion < 1 || calificacion > 20)
         alert ('⚠️ Profe no puede dejar vacio el campo de calificacion. Ademas no sea malo en ponerle un 0 a los alumnos :( .Porfavor ingrese una calificacion entre 1 y 20 puntos.')
        }while (calificacion < 1 || calificacion > 20);
        if (calificacion > mayor ){mayor = calificacion}
        if (calificacion < menor ){menor = calificacion}
        if (calificacion >= 13) {
            aprobados++;
        } else {
            desaprobados++;
        }
     sumaDeCalificaciones += calificacion; 
     
    }

Totaldealumnos += CantidadDealumnos;
promedioDeCalificaciones = sumaDeCalificaciones / CantidadDealumnos;
//Ahora usmaos if , else if , else para mostrar si el curso a sido aprobado o no
if (promedioDeCalificaciones >= 14) {
    alert(' ¡🥳 Felicidades! El curso a sido aprobado con un promedio de ' + promedioDeCalificaciones )

}
else if (promedioDeCalificaciones >= 11) {
    alert('El curso a sido aprobado con un promedio de ' + promedioDeCalificaciones  );
}
else{
    alert('El curso a sido desaprobado con un promedio de ' + promedioDeCalificaciones );

}
//cerramos el bucle while con break pero antes le preguntamos al usuario si desear ingresar mas calificaciones
//si en caso desea salir entonces le mostramos un mensaje de agradecimiento por usar el programa
    continuar = confirm('¿ Desea ingresar mas calificaciones ?');
    if (continuar == false){
        alert(`█▀▀ █▀█ ▄▀█ █▀▀ █ ▄▀█ █▀
█▄█ █▀▄ █▀█ █▄▄ █ █▀█ ▄█

        GRACIAS POR USAR EL PROGRAMA 🙌`);
        break;
    }
 
}
//ahora mostramos con wuiteln los resultados del curso para que logre escribirlo directamente a la pagina y aplicarle class
//con img puse la foto del profesor con con su nombre quien puso las calificaciones 
document.writeln(`
<img src="img/f1.png" class="logo2">
<h2> PROFESOR : ANGEL DANIEL FUENTES SEGURA </h2>
<div class="contenido">
  <h2>📊 REPORTE DEL CURSO -${materia}(PRE)</h2>
  <p><b>Promedio:</b> ${promedioDeCalificaciones}</p>
  <p><b>Mayor nota:</b> ${mayor}</p>
  <p><b>Menor nota:</b> ${menor}</p>
  <p><b>Aprobados:</b> ${aprobados}</p>
  <p><b>Desaprobados:</b> ${desaprobados}</p>
  <p><b>total de alumnos:</b> ${Totaldealumnos}</p>
</div>
`);

document.writeln(`
<footer>
  <p>© 2026 Sistema de Notas — Calcula todo menos tu futuro</p>
</footer>
`)

//musica para el ambiente
function Musica() {
  const audio = document.getElementById("musica");

  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}
