const pasos = `
<h3>Paso 1: Interpretación</h3>
<p>
Buscamos un vector <b>(x, y, z)</b> que no cambie al multiplicarse por la matriz.
A este tipo de vector se le llama <b>vector estacionario</b>.
</p>

<h3>Paso 2: Plantear el sistema</h3>
<p>
De la multiplicación matricial se obtiene:
</p>
<p>
0.3x + 0.2y + 0.25z = x<br>
0.5x + 0.6y + 0.25z = y<br>
0.2x + 0.2y + 0.5z = z
</p>

<h3>Paso 3: Pasar todo a un lado</h3>
<p>
Restando x, y y z respectivamente:
</p>
<p>
-0.7x + 0.2y + 0.25z = 0<br>
0.5x - 0.4y + 0.25z = 0<br>
0.2x + 0.2y - 0.5z = 0
</p>

<h3>Paso 4: Eliminar variables</h3>
<p>
Restando la primera ecuación menos la segunda se obtiene:
</p>
<p>
-12x + 6y = 0 ⇒ y = 2x
</p>

<h3>Paso 5: Sustitución</h3>
<p>
Sustituyendo y = 2x en la tercera ecuación:
</p>
<p>
2x + 4x - 5z = 0 ⇒ z = 6/5 x
</p>

<h3>Paso 6: Usar la condición</h3>
<p>
x + y + z = 1<br>
x + 2x + 6/5 x = 1
</p>

<h3>Paso 7: Resultado</h3>
<p>
x = 5/21<br>
y = 10/21<br>
z = 2/7
</p>

<p><b>Verificación:</b> x + y + z = 1 ✔️</p>
`;

document.getElementById("pasos").innerHTML = pasos;
