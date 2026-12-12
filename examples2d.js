// =====================================================================
//  Ejemplos reales de Godot 4 (2D) para cada tema de los ejercicios.
//  Son scripts de proyecto de verdad (extends Node2D, _process, etc.),
//  por eso la consola de GDConsola NO los ejecuta: sirven para LEER
//  cómo se usa cada tema dentro de un juego, y se pueden copiar al editor.
//  Estructura: EXAMPLES_2D[tema] = { label, items: [{ title, intro, code, notes[] }] }
//  Las claves de tema coinciden con las de EXERCISES (variables, bucles...).
// =====================================================================
const EXAMPLES_2D = {

  // ------------------------------------------------------------------
  variables: {
    label: 'Variables',
    items: [
      {
        title: 'Vida, velocidad y nodos del jugador',
        intro: 'Casi todo script de personaje empieza declarando sus datos: cuánta vida tiene, qué tan rápido va y a qué nodos hijos necesita acceder.',
        code: `extends CharacterBody2D

const VELOCIDAD_MAX = 300.0      # constante: nunca cambia
@export var vida_maxima: int = 100   # editable desde el Inspector

var vida = 100                   # variable normal, cambia en el juego
var velocidad := 0.0             # := deduce el tipo (float)
var nombre = "Jugador"           # String

@onready var sprite = $Sprite2D  # nodo hijo, listo cuando entra al árbol
@onready var etiqueta = $Label

func _ready():
	etiqueta.text = nombre + ": " + str(vida)
	print("Vida inicial: ", vida)

func _physics_process(delta):
	velocidad = VELOCIDAD_MAX * 0.5   # se reasigna cuando quieras
	velocity.x = velocidad
	move_and_slide()`,
        notes: [
          '<code>const</code> es para valores fijos (se escriben en MAYÚSCULAS por convención). Si intentas cambiarla, Godot da error.',
          '<code>@export</code> hace que la variable aparezca en el Inspector: puedes ajustar la vida de cada instancia sin tocar el código.',
          '<code>:=</code> deduce el tipo del valor de la derecha. <code>velocidad</code> queda como <code>float</code> para siempre.',
          '<code>@onready</code> espera a que la escena esté lista para buscar <code>$Sprite2D</code>. Sin él, el nodo aún no existiría y daría <code>null</code>.',
          '<code>str(vida)</code> convierte el número a texto para poder concatenarlo con <code>+</code>.',
        ],
      },
      {
        title: 'Contador de monedas con HUD',
        intro: 'Una variable que cambia durante la partida y se refleja en pantalla. Es el patrón más básico de puntuación.',
        code: `extends Node2D

var monedas = 0
var puntos = 0
var nivel_completo = false

@onready var label_monedas = $HUD/LabelMonedas

func _ready():
	actualizar_hud()

func recoger_moneda():
	monedas += 1          # suma 1 a lo que había
	puntos += 50
	actualizar_hud()

func actualizar_hud():
	# % rellena los huecos %d (entero) en orden
	label_monedas.text = "Monedas: %d  Puntos: %d" % [monedas, puntos]`,
        notes: [
          '<code>monedas += 1</code> es lo mismo que <code>monedas = monedas + 1</code>.',
          'Las variables declaradas fuera de una función (arriba del script) son <b>campos</b>: viven mientras exista el nodo y todas las funciones las ven.',
          '<code>"%d" % [a, b]</code> es el formateo de strings: cada <code>%d</code> se reemplaza por un valor de la lista, en orden.',
          'Al separar <code>actualizar_hud()</code> en su propia función, la llamas desde cualquier sitio sin repetir código.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  condicionales: {
    label: 'Condicionales',
    items: [
      {
        title: 'Saltar solo si estás en el suelo',
        intro: 'El if más repetido en plataformas: combinar la tecla pulsada con una condición del mundo (¿toca el suelo?).',
        code: `extends CharacterBody2D

const FUERZA_SALTO = -400.0
const GRAVEDAD = 900.0

func _physics_process(delta):
	# Si NO está en el suelo, cae
	if not is_on_floor():
		velocity.y += GRAVEDAD * delta

	# Salto: tecla recién pulsada Y pisando suelo
	if Input.is_action_just_pressed("saltar") and is_on_floor():
		velocity.y = FUERZA_SALTO

	# Dirección horizontal: -1, 0 o 1
	var dir = Input.get_axis("izquierda", "derecha")
	if dir != 0:
		velocity.x = dir * 250.0
	else:
		velocity.x = move_toward(velocity.x, 0, 20.0)  # frena

	move_and_slide()`,
        notes: [
          '<code>and</code> exige que <b>ambas</b> condiciones sean verdaderas. Sin <code>is_on_floor()</code> el jugador podría volar saltando en el aire.',
          '<code>is_action_just_pressed</code> es verdadero solo el frame en que pulsas (no mientras la mantienes), ideal para saltar.',
          'En Godot el eje Y positivo apunta <b>hacia abajo</b>, por eso el salto es un valor <b>negativo</b>.',
          '<code>if / else</code> decide si el personaje acelera o frena según haya input.',
        ],
      },
      {
        title: 'Estados del enemigo con if / elif / match',
        intro: 'Un enemigo cambia su comportamiento según la distancia al jugador (if/elif/else) y según su estado actual (match).',
        code: `extends CharacterBody2D

enum Estado { PATRULLA, PERSEGUIR, ATACAR }
var estado = Estado.PATRULLA
var vida = 30

@onready var jugador = get_node("../Jugador")

func _physics_process(delta):
	var distancia = global_position.distance_to(jugador.global_position)

	# 1) Decidir el estado según la distancia
	if distancia < 40:
		estado = Estado.ATACAR
	elif distancia < 200:
		estado = Estado.PERSEGUIR
	else:
		estado = Estado.PATRULLA

	# 2) Actuar según el estado
	match estado:
		Estado.PATRULLA:
			velocity = Vector2.ZERO
		Estado.PERSEGUIR:
			velocity = global_position.direction_to(jugador.global_position) * 120
		Estado.ATACAR:
			velocity = Vector2.ZERO
			print("¡Golpe!")

	move_and_slide()

func recibir_dano(cantidad):
	vida -= cantidad
	if vida <= 0:
		queue_free()          # elimina el nodo del juego`,
        notes: [
          '<code>if / elif / else</code> se evalúa de arriba abajo y se queda con la <b>primera</b> condición verdadera: por eso van de lo más restrictivo (&lt; 40) a lo más amplio.',
          '<code>enum</code> da nombres legibles a los estados en lugar de números sueltos (0, 1, 2).',
          '<code>match</code> es como un if/elif encadenado pero más limpio cuando comparas una sola variable con varios valores.',
          '<code>queue_free()</code> borra el nodo de forma segura al final del frame.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  bucles: {
    label: 'Bucles',
    items: [
      {
        title: 'Crear una fila de enemigos con for',
        intro: 'Con un for repites una acción N veces: aquí instanciamos una escena de enemigo cinco veces, cada una más a la derecha.',
        code: `extends Node2D

# Escena que se carga una sola vez al inicio
var escena_enemigo = preload("res://enemigo.tscn")

func _ready():
	crear_fila(5)

func crear_fila(cantidad: int):
	for i in range(cantidad):          # i vale 0, 1, 2, 3, 4
		var enemigo = escena_enemigo.instantiate()
		enemigo.position = Vector2(100 + i * 80, 200)
		add_child(enemigo)             # lo mete en la escena
		print("Enemigo ", i, " en x = ", enemigo.position.x)`,
        notes: [
          '<code>range(5)</code> produce 0, 1, 2, 3, 4 (el 5 no entra). <code>i</code> es el contador de la vuelta actual.',
          '<code>100 + i * 80</code> separa cada enemigo 80 píxeles del anterior: en la vuelta 0 está en x=100, en la 1 en x=180, etc.',
          '<code>instantiate()</code> crea una copia nueva de la escena; sin <code>add_child()</code> existiría pero no se vería ni funcionaría.',
          '<code>preload</code> carga el recurso al compilar el script, así no hay tirones al crear enemigos.',
        ],
      },
      {
        title: 'Recorrer un grupo y usar break / while',
        intro: 'Los nodos se pueden etiquetar con grupos (por ejemplo "enemigos"). Un for recorre todos los que haya en ese momento.',
        code: `extends Node2D

func eliminar_enemigos_lejanos(centro: Vector2, radio: float):
	for enemigo in get_tree().get_nodes_in_group("enemigos"):
		if enemigo.global_position.distance_to(centro) > radio:
			enemigo.queue_free()

func hay_enemigo_cerca(centro: Vector2) -> bool:
	for enemigo in get_tree().get_nodes_in_group("enemigos"):
		if enemigo.global_position.distance_to(centro) < 100:
			return true       # corta el bucle y la función
	return false

# while: repetir mientras se cumpla una condición
var ocupadas = [Vector2(0, 0), Vector2(64, 0)]

func posicion_libre(inicio: Vector2) -> Vector2:
	var pos = inicio
	while ocupadas.has(pos):      # mientras el hueco esté tomado...
		pos.x += 64               # ...corre 64 px a la derecha
	return pos                    # primer hueco libre`,
        notes: [
          '<code>for x in lista</code> recorre los elementos directamente, sin necesidad de índices.',
          '<code>return true</code> dentro del for sale en cuanto encuentra uno: no hace falta revisar el resto.',
          '<code>while</code> repite hasta que la condición sea falsa: aquí busca el primer hueco libre. Cuida que la condición llegue a ser falsa o el juego se congela. Para esperar tiempo NO uses while: usa <code>delta</code> en <code>_process</code> o un <code>Timer</code>.',
          '<code>continue</code> salta a la siguiente vuelta y <code>break</code> termina el bucle entero.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  funciones: {
    label: 'Funciones',
    items: [
      {
        title: 'Daño y curación con parámetros y return',
        intro: 'Agrupar la lógica en funciones pequeñas hace el código reutilizable: cualquier enemigo, trampa o bala llama a la misma función.',
        code: `extends CharacterBody2D

var vida = 100
const VIDA_MAXIMA = 100

func recibir_dano(cantidad: int) -> void:
	vida = max(vida - cantidad, 0)     # nunca baja de 0
	print("Vida: ", vida)
	if esta_muerto():
		morir()

func curar(cantidad: int) -> void:
	vida = min(vida + cantidad, VIDA_MAXIMA)   # nunca pasa del máximo

func esta_muerto() -> bool:
	return vida <= 0

func porcentaje_vida() -> float:
	return float(vida) / VIDA_MAXIMA * 100.0

func morir():
	print("Fin del juego")
	queue_free()`,
        notes: [
          '<code>(cantidad: int)</code> es un parámetro con tipo: quien llama debe pasar un entero (<code>recibir_dano(25)</code>).',
          '<code>-> void</code> significa "no devuelve nada"; <code>-> bool</code> y <code>-> float</code> indican qué tipo de valor devuelve con <code>return</code>.',
          '<code>max</code> y <code>min</code> evitan valores imposibles (vida negativa o por encima del máximo) en una sola línea.',
          '<code>float(vida)</code> convierte antes de dividir: si no, dividir dos enteros daría resultado entero (0 en vez de 0.75).',
        ],
      },
      {
        title: 'Disparar con parámetros por defecto',
        intro: 'Los parámetros con valor por defecto permiten llamar a la misma función de forma simple o detallada.',
        code: `extends Node2D

var escena_bala = preload("res://bala.tscn")

# Si no pasas argumentos, dispara a la derecha con velocidad 400
func disparar(direccion: Vector2 = Vector2.RIGHT, velocidad: float = 400.0):
	var bala = escena_bala.instantiate()
	bala.global_position = $Canon.global_position
	bala.velocidad = direccion.normalized() * velocidad
	get_tree().current_scene.add_child(bala)

func _unhandled_input(event):
	if event.is_action_pressed("disparar"):
		disparar()                          # usa los valores por defecto
	if event.is_action_pressed("disparo_fuerte"):
		disparar(Vector2.UP, 700.0)         # los reemplaza`,
        notes: [
          '<code>direccion: Vector2 = Vector2.RIGHT</code>: si omites ese argumento, vale <code>(1, 0)</code>.',
          '<code>normalized()</code> deja el vector con largo 1, así la velocidad no depende de cuánto "mida" la dirección que le pasen.',
          'La misma función sirve para el jugador, torretas o enemigos: solo cambia lo que le pasas.',
          '<code>_unhandled_input</code> es una función especial de Godot: el motor la llama solo cuando hay un evento (tecla, clic).',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  funciones2d: {
    label: 'Funciones 2D',
    items: [
      {
        title: 'Gravedad, límite de pantalla y dar la vuelta',
        intro: 'Funciones pequeñas que resuelven un problema 2D concreto y que luego combinas en _physics_process.',
        code: `extends CharacterBody2D

const GRAVEDAD = 900.0
const ANCHO_PANTALLA = 1152.0
var direccion = 1          # 1 = derecha, -1 = izquierda

func aplicar_gravedad(delta):
	if not is_on_floor():
		velocity.y += GRAVEDAD * delta

func dentro_de_pantalla() -> bool:
	return position.x >= 0 and position.x <= ANCHO_PANTALLA

func dar_la_vuelta_en_pared():
	if is_on_wall():
		direccion *= -1               # invierte el sentido
		$Sprite2D.flip_h = direccion < 0   # espeja el dibujo

func _physics_process(delta):
	aplicar_gravedad(delta)
	dar_la_vuelta_en_pared()
	velocity.x = direccion * 100.0
	move_and_slide()
	position.x = clamp(position.x, 0.0, ANCHO_PANTALLA)`,
        notes: [
          'Multiplicar por <code>delta</code> (segundos entre frames) hace que la caída dure lo mismo en un PC rápido y en uno lento.',
          '<code>direccion *= -1</code> invierte el signo: 1 pasa a -1 y viceversa. Es la forma clásica de hacer patrullas.',
          '<code>flip_h</code> espeja el Sprite2D horizontalmente; <code>direccion &lt; 0</code> es un booleano que se asigna directo.',
          '<code>clamp(valor, min, max)</code> deja el valor dentro del rango: el personaje no sale de la pantalla.',
        ],
      },
      {
        title: 'Enemigo más cercano y colisión con rectángulos',
        intro: 'Funciones típicas de lógica 2D: buscar el objetivo más cercano y comprobar si dos cajas se solapan.',
        code: `extends Node2D

func enemigo_mas_cercano(desde: Vector2):
	var mejor = null
	var mejor_dist = INF                       # infinito: cualquiera será menor
	for e in get_tree().get_nodes_in_group("enemigos"):
		var d = desde.distance_squared_to(e.global_position)
		if d < mejor_dist:
			mejor_dist = d
			mejor = e
	return mejor

func se_tocan(a: Rect2, b: Rect2) -> bool:
	return a.intersects(b)

func _process(delta):
	var objetivo = enemigo_mas_cercano($Torreta.global_position)
	if objetivo != null:
		$Torreta.look_at(objetivo.global_position)   # apunta hacia él`,
        notes: [
          '<code>distance_squared_to</code> evita la raíz cuadrada: es más rápido y sirve igual para comparar "cuál está más cerca".',
          '<code>INF</code> como valor inicial garantiza que el primer enemigo siempre gane la primera comparación.',
          'La función devuelve <code>null</code> si no hay enemigos, por eso se comprueba <code>!= null</code> antes de usarlo.',
          '<code>Rect2.intersects()</code> detecta solapamiento de dos rectángulos: la base de colisiones simples sin física.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  vector2: {
    label: 'Vector2 y matemática',
    items: [
      {
        title: 'Mover al jugador en 8 direcciones',
        intro: 'Un Vector2 guarda x e y juntos. Aquí se usa para leer el input, mantener velocidad constante en diagonales y moverse.',
        code: `extends CharacterBody2D

const VELOCIDAD = 220.0

func _physics_process(delta):
	# Vector2 con x e y entre -1 y 1
	var dir = Input.get_vector("izquierda", "derecha", "arriba", "abajo")

	# get_vector ya viene normalizado; si lo armas a mano:
	# var dir = Vector2(derecha - izquierda, abajo - arriba).normalized()

	velocity = dir * VELOCIDAD       # vector * número = escala el largo
	move_and_slide()

	# Ejemplos de operaciones
	var pos_objetivo = position + Vector2(50, 0)    # sumar vectores
	print("x = ", position.x, "  y = ", position.y)
	print("largo de la velocidad: ", velocity.length())`,
        notes: [
          '<code>Input.get_vector</code> combina cuatro acciones en un vector. Con teclado en diagonal (1, 1) tendría largo 1.41: por eso se normaliza.',
          '<code>normalized()</code> conserva la dirección pero fuerza el largo a 1: sin él, ir en diagonal sería ~41% más rápido.',
          '<code>vector * número</code> multiplica ambas componentes; <code>vector + vector</code> suma x con x e y con y.',
          '<code>.x</code> y <code>.y</code> acceden a cada componente; <code>.length()</code> da el largo (la velocidad real).',
        ],
      },
      {
        title: 'Perseguir al jugador, lerp y distancia',
        intro: 'Vectores para apuntar a un objetivo: dirección, distancia y suavizado.',
        code: `extends CharacterBody2D

const VELOCIDAD = 120.0
@onready var jugador = get_node("../Jugador")

func _physics_process(delta):
	var distancia = global_position.distance_to(jugador.global_position)

	if distancia > 30:
		# vector unitario que apunta hacia el jugador
		var dir = global_position.direction_to(jugador.global_position)
		velocity = dir * VELOCIDAD
	else:
		velocity = Vector2.ZERO          # ya llegó, se detiene
	move_and_slide()

# ------------------------------------------------
# camara.gd (script en la Camera2D): sigue suavemente con lerp
# extends Camera2D
# func _process(delta):
#     global_position = global_position.lerp(jugador.global_position, 5.0 * delta)

# Vida que baja con barrera de seguridad
func bajar_vida(v, cantidad):
	return clamp(v - cantidad, 0, 100)`,
        notes: [
          '<code>direction_to</code> devuelve un vector de largo 1 que apunta del enemigo al jugador (equivale a <code>(b - a).normalized()</code>).',
          '<code>Vector2.ZERO</code> es <code>(0, 0)</code>: "sin movimiento".',
          '<code>lerp(a, b, t)</code> da un punto intermedio entre a y b. Con un t pequeño cada frame, la cámara se acerca de forma suave (efecto de "amortiguación").',
          '<code>clamp</code> mantiene un valor entre un mínimo y un máximo.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  godot4: {
    label: 'Godot 4: tipos y arranque',
    items: [
      {
        title: 'Anatomía de un script: _ready, @export y @onready',
        intro: 'Los scripts de Godot 4 siguen un orden habitual: extends, constantes, exportadas, variables, @onready y luego las funciones del ciclo de vida.',
        code: `class_name Jugador
extends CharacterBody2D

signal murio

@export var velocidad: float = 200.0      # visible en el Inspector
@export var vida_maxima: int = 100

var vida: int = 0

@onready var sprite: Sprite2D = $Sprite2D
@onready var anim: AnimationPlayer = $AnimationPlayer

func _ready() -> void:
	# Se ejecuta UNA vez, cuando el nodo y sus hijos ya existen
	vida = vida_maxima
	anim.play("idle")

func _process(delta: float) -> void:
	# Se ejecuta CADA frame (dibujo, animaciones, UI)
	pass

func _physics_process(delta: float) -> void:
	# Se ejecuta a ritmo fijo (60 veces/s): movimiento y colisiones
	var dir := Input.get_axis("izquierda", "derecha")
	velocity.x = dir * velocidad
	move_and_slide()`,
        notes: [
          '<code>extends CharacterBody2D</code> dice de qué tipo de nodo es el script; hereda todo lo que ese nodo puede hacer (<code>velocity</code>, <code>move_and_slide()</code>).',
          '<code>_ready</code> corre una vez al entrar a la escena; <code>_process</code> en cada frame; <code>_physics_process</code> a intervalo fijo: usa esta última para mover cuerpos físicos.',
          'En Godot 4 las anotaciones llevan <code>@</code>: <code>@export</code>, <code>@onready</code>. (En Godot 3 era <code>export</code> y <code>onready</code> sin arroba.)',
          '<code>5 / 2</code> con enteros da 2; con <code>5.0 / 2</code> da 2.5. Por eso las velocidades se escriben como <code>float</code> (200.0).',
        ],
      },
      {
        title: 'Tipos numéricos: int, float y delta',
        intro: 'Los errores más comunes al empezar vienen de mezclar int y float. Este script muestra dónde importa.',
        code: `extends Node2D

var monedas: int = 7
var total: int = 10
var velocidad: float = 150.0

func _ready():
	# División entera: ambos son int -> resultado int
	print(monedas / total)           # 0  (!)
	# Convierte uno a float para obtener decimales
	print(float(monedas) / total)    # 0.7
	# Porcentaje listo para mostrar
	var pct := int(float(monedas) / total * 100)
	print(pct, "%")                  # 70%

func _process(delta: float) -> void:
	# delta es un float: segundos desde el frame anterior
	position.x += velocidad * delta  # float * float = float`,
        notes: [
          'Dividir <b>dos enteros</b> descarta los decimales: <code>7 / 10</code> es 0. Godot 4 incluso avisa con una advertencia (<i>integer division</i>).',
          '<code>float(x)</code> e <code>int(x)</code> convierten entre tipos. <code>int()</code> recorta, no redondea (usa <code>roundi()</code> para redondear).',
          '<code>delta</code> es siempre float; al multiplicarlo por una velocidad float, el movimiento es suave y no depende de los FPS.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  arrays: {
    label: 'Arrays',
    items: [
      {
        title: 'Inventario y puntos de patrulla',
        intro: 'Un array guarda una lista ordenada: objetos del inventario, posiciones de una ruta, niveles desbloqueados...',
        code: `extends CharacterBody2D

var inventario = ["espada", "poción"]
var ruta = [Vector2(100, 300), Vector2(400, 300), Vector2(400, 100)]
var indice_ruta = 0

func recoger(objeto: String):
	if objeto in inventario:
		print("Ya tienes ", objeto)
		return
	inventario.append(objeto)             # agrega al final
	print("Inventario (", inventario.size(), "): ", inventario)

func usar_pocion():
	if inventario.has("poción"):
		inventario.erase("poción")        # quita la primera coincidencia
		print("Curado")

func _physics_process(delta):
	var destino = ruta[indice_ruta]       # acceso por índice
	if global_position.distance_to(destino) < 5:
		indice_ruta = (indice_ruta + 1) % ruta.size()   # vuelve a 0 al final
	velocity = global_position.direction_to(destino) * 100
	move_and_slide()`,
        notes: [
          '<code>append</code> añade al final; <code>erase</code> quita un valor; <code>size()</code> dice cuántos elementos hay; <code>has</code> / <code>in</code> comprueban si existe.',
          'Los índices empiezan en 0: <code>ruta[0]</code> es el primer punto y el último es <code>ruta[ruta.size() - 1]</code> (o <code>ruta[-1]</code>).',
          'El truco <code>(i + 1) % size</code> hace que el índice dé la vuelta: tras el último punto vuelve al primero, formando una patrulla circular.',
          'Un array puede guardar cualquier tipo, incluso <code>Vector2</code>.',
        ],
      },
      {
        title: 'Filtrar y ordenar enemigos',
        intro: 'Con arrays puedes quedarte solo con lo que cumple una condición, sumar valores o ordenar por una propiedad.',
        code: `extends Node2D

var origen = Vector2.ZERO

# Regla de orden: true si "a" va antes que "b"
func comparar_distancia(a, b) -> bool:
	return a.global_position.distance_to(origen) < b.global_position.distance_to(origen)

func _ready():
	var enemigos = get_tree().get_nodes_in_group("enemigos")

	# Solo los que tienen poca vida
	var debiles = enemigos.filter(func(e): return e.vida < 20)

	# Sacar una lista con sus nombres
	var nombres = enemigos.map(func(e): return e.name)

	# Total de vida de todos
	var vida_total = 0
	for e in enemigos:
		vida_total += e.vida

	# Ordenar del más cercano al más lejano
	origen = $Jugador.global_position
	enemigos.sort_custom(comparar_distancia)

	print("Débiles: ", debiles.size(), " Total vida: ", vida_total)
	if enemigos.size() > 0:
		print("El más cercano: ", enemigos[0].name)`,
        notes: [
          '<code>filter</code> y <code>map</code> reciben una función anónima (<code>func(e): ...</code>) y se aplican a cada elemento.',
          '<code>sort_custom</code> ordena con tu propia regla: <code>comparar_distancia</code> recibe dos elementos y devuelve <code>true</code> si <code>a</code> va antes que <code>b</code>.',
          'Siempre comprueba <code>size() &gt; 0</code> antes de leer <code>enemigos[0]</code>: en un array vacío daría error de índice fuera de rango.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  diccionarios: {
    label: 'Diccionarios',
    items: [
      {
        title: 'Estadísticas y datos de un objeto',
        intro: 'Un diccionario asocia una clave con un valor: perfecto para datos con nombre, como las stats de un personaje o un ítem.',
        code: `extends Node2D

var stats = {
	"vida": 100,
	"ataque": 12,
	"defensa": 5,
}

var items = {
	"pocion": {"nombre": "Poción", "cura": 30, "precio": 15},
	"espada": {"nombre": "Espada", "dano": 20, "precio": 80},
}

func _ready():
	print(stats["ataque"])               # 12
	stats["ataque"] += 3                  # modificar
	stats["velocidad"] = 200              # agregar clave nueva

	if stats.has("defensa"):
		print("Defensa: ", stats["defensa"])

	for clave in stats:                   # recorre las claves
		print(clave, " = ", stats[clave])

	var precio = items["espada"]["precio"]   # diccionario dentro de otro
	print("Cuesta ", precio)

	# .get() evita errores si la clave no existe
	print(stats.get("magia", 0))`,
        notes: [
          'Se accede con la clave entre corchetes: <code>stats["vida"]</code>. Asignar a una clave que no existe la <b>crea</b>.',
          '<code>has(clave)</code> comprueba si existe; <code>get(clave, defecto)</code> devuelve un valor por defecto en vez de dar error.',
          'Un <code>for</code> sobre un diccionario recorre sus <b>claves</b> (también puedes usar <code>.keys()</code> y <code>.values()</code>).',
          'Los diccionarios se pueden anidar: ideal para una tienda con muchos objetos y varias propiedades cada uno.',
        ],
      },
      {
        title: 'Guardar y cargar partida',
        intro: 'Los diccionarios se convierten fácilmente a JSON, por eso son la base de casi todos los sistemas de guardado.',
        code: `extends Node

const RUTA = "user://partida.json"

var datos = {
	"nivel": 1,
	"monedas": 0,
	"posicion": {"x": 0.0, "y": 0.0},
}

func guardar(jugador):
	datos["posicion"]["x"] = jugador.position.x
	datos["posicion"]["y"] = jugador.position.y
	var archivo = FileAccess.open(RUTA, FileAccess.WRITE)
	archivo.store_string(JSON.stringify(datos))   # dict -> texto

func cargar(jugador):
	if not FileAccess.file_exists(RUTA):
		return
	var archivo = FileAccess.open(RUTA, FileAccess.READ)
	var cargado = JSON.parse_string(archivo.get_as_text())  # texto -> dict
	if cargado != null:
		datos = cargado
		jugador.position = Vector2(datos["posicion"]["x"], datos["posicion"]["y"])`,
        notes: [
          '<code>user://</code> es la carpeta de datos del jugador (siempre escribible, en cualquier sistema operativo).',
          '<code>JSON.stringify</code> convierte el diccionario en texto para guardarlo; <code>JSON.parse_string</code> lo devuelve a diccionario.',
          'Como JSON no conoce <code>Vector2</code>, la posición se guarda como dos números (<code>x</code> e <code>y</code>) y se reconstruye al cargar.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  tipado: {
    label: 'Tipado, const y enum',
    items: [
      {
        title: 'Constantes y enum para un arma',
        intro: 'const evita "números mágicos" y enum da nombres claros a opciones cerradas (tipo de arma, estado, dirección).',
        code: `extends Node2D

enum Arma { PUNOS, ESPADA, ARCO }

const DANO = {
	Arma.PUNOS: 5,
	Arma.ESPADA: 20,
	Arma.ARCO: 12,
}
const ALCANCE_MAXIMO: float = 300.0

var arma_actual: Arma = Arma.PUNOS
var municion: int = 10

func cambiar_arma(nueva: Arma) -> void:
	arma_actual = nueva
	print("Ahora usas: ", Arma.keys()[nueva])   # "ESPADA", ...

func atacar() -> int:
	if arma_actual == Arma.ARCO and municion <= 0:
		print("Sin flechas")
		return 0
	if arma_actual == Arma.ARCO:
		municion -= 1
	return DANO[arma_actual]

func _ready():
	cambiar_arma(Arma.ESPADA)
	print("Daño: ", atacar())`,
        notes: [
          '<code>enum Arma { PUNOS, ESPADA, ARCO }</code> crea valores 0, 1, 2 con nombre; en el código escribes <code>Arma.ESPADA</code> en vez de un 1 que nadie entiende.',
          '<code>const DANO = {...}</code> es una tabla fija: cambiar el balance del juego es editar un solo lugar.',
          '<code>var x: int</code> declara el tipo: Godot avisa si asignas algo incompatible y el editor ofrece mejor autocompletado.',
          '<code>-&gt; int</code> y <code>nueva: Arma</code> también tipan los parámetros y el valor devuelto.',
        ],
      },
      {
        title: 'Tipado estático en funciones de juego',
        intro: 'Poner tipos ayuda a detectar errores antes de ejecutar y hace el código más rápido y fácil de leer.',
        code: `extends Node2D

const GRAVEDAD: float = 980.0
const MAX_VIDAS: int = 3

var vidas: int = MAX_VIDAS
var tiempo: float = 0.0
var nombre: String = "Nivel 1"
var posiciones: Array[Vector2] = []     # array tipado
var activo: bool = true

func sumar(a: int, b: int) -> int:
	return a + b

func distancia(a: Vector2, b: Vector2) -> float:
	return a.distance_to(b)

func perder_vida() -> void:
	vidas -= 1
	if vidas <= 0:
		activo = false

func _process(delta: float) -> void:
	if not activo:
		return
	tiempo += delta
	var seg := int(tiempo)              # := deduce int
	$Reloj.text = "%02d:%02d" % [floori(seg / 60.0), seg % 60]`,
        notes: [
          '<code>Array[Vector2]</code> es un array que solo acepta <code>Vector2</code>: si intentas meter un texto, Godot lo marca como error.',
          'Con <code>:=</code> el tipo se deduce y queda fijo; con <code>: tipo =</code> lo declaras tú explícitamente.',
          '<code>return</code> a secas sale de la función cuando ya no hay nada que hacer (aquí, si el juego terminó).',
          '<code>"%02d:%02d"</code> rellena con ceros a la izquierda: 5 segundos se ve como <code>00:05</code>.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  clases: {
    label: 'Clases',
    items: [
      {
        title: 'Enemigo base y enemigos que heredan',
        intro: 'Una clase base reúne lo común (vida, recibir daño) y las clases hijas cambian solo lo que las hace distintas.',
        code: `# enemigo.gd
class_name Enemigo
extends CharacterBody2D

var vida: int = 30
var velocidad: float = 80.0

func _init(vida_inicial: int = 30):
	vida = vida_inicial

func recibir_dano(cantidad: int) -> void:
	vida -= cantidad
	if vida <= 0:
		morir()

func morir() -> void:
	queue_free()

func mover(delta: float) -> void:
	position.x -= velocidad * delta

# ------------------------------------------------
# slime.gd  (otro archivo)
class_name Slime
extends Enemigo

func _init():
	super(15)                  # llama al _init del padre
	velocidad = 40.0

# Reemplaza un método del padre
func morir() -> void:
	print("El slime se deshace")
	super.morir()              # además hace lo del padre (queue_free)`,
        notes: [
          '<code>class_name</code> registra la clase con un nombre global: puedes escribir <code>Enemigo.new()</code> o usarla como tipo en cualquier script.',
          '<code>extends Enemigo</code> hace que <code>Slime</code> herede vida, velocidad y todos los métodos sin copiarlos.',
          'Un método con el mismo nombre en el hijo lo <b>reemplaza</b>; <code>super.morir()</code> permite ejecutar también la versión del padre.',
          '<code>_init</code> es el constructor: se ejecuta al hacer <code>Slime.new()</code>, antes de que el nodo entre a la escena.',
        ],
      },
      {
        title: 'Clase interna para datos de un ítem',
        intro: 'Para agrupar datos sin crear un archivo nuevo puedes declarar una clase dentro de tu script.',
        code: `extends Node2D

class Item:
	var nombre: String
	var cantidad: int
	var precio: int

	func _init(n: String, c: int, p: int):
		nombre = n
		cantidad = c
		precio = p

	func valor_total() -> int:
		return cantidad * precio

	func describir() -> String:
		return "%s x%d" % [nombre, cantidad]

var mochila: Array[Item] = []

func _ready():
	mochila.append(Item.new("Poción", 3, 15))
	mochila.append(Item.new("Flecha", 20, 2))

	var total := 0
	for item in mochila:
		print(item.describir(), " = ", item.valor_total())
		total += item.valor_total()
	print("Valor de la mochila: ", total)`,
        notes: [
          'Cada <code>Item.new(...)</code> crea una <b>instancia</b> independiente con sus propios valores de nombre, cantidad y precio.',
          'Los métodos de la clase (<code>valor_total</code>) usan los datos de su propia instancia; así el código queda ordenado y legible.',
          '<code>Array[Item]</code> es un array tipado con tu propia clase.',
          'Si la clase se vuelve grande, muévela a su propio archivo con <code>class_name</code>.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  senales: {
    label: 'Señales',
    items: [
      {
        title: 'Moneda que avisa al HUD con una señal',
        intro: 'Las señales permiten que un nodo avise "pasó algo" sin conocer a quién le interesa. Así el jugador y la interfaz no quedan pegados.',
        code: `# jugador.gd
extends CharacterBody2D

signal monedas_cambiaron(total: int)
signal murio

var monedas: int = 0
var vida: int = 3

func sumar_moneda() -> void:
	monedas += 1
	monedas_cambiaron.emit(monedas)      # avisa a quien escuche

func recibir_dano() -> void:
	vida -= 1
	if vida <= 0:
		murio.emit()

# ------------------------------------------------
# hud.gd  (otro script)
extends CanvasLayer

@onready var label = $LabelMonedas

func _ready() -> void:
	var jugador = get_node("../Jugador")
	jugador.monedas_cambiaron.connect(_on_monedas_cambiaron)
	jugador.murio.connect(_on_jugador_murio)

func _on_monedas_cambiaron(total: int) -> void:
	label.text = "Monedas: %d" % total

func _on_jugador_murio() -> void:
	label.text = "GAME OVER"`,
        notes: [
          '<code>signal nombre(parametros)</code> declara la señal; <code>nombre.emit(valores)</code> la dispara.',
          '<code>objeto.señal.connect(funcion)</code> conecta: cuando se emite, Godot llama a esa función con los mismos argumentos.',
          'El jugador <b>no sabe</b> que existe el HUD. Puedes añadir sonido, logros u otras reacciones conectando más funciones, sin tocar jugador.gd.',
          'Por convención, la función receptora se llama <code>_on_nodo_señal</code>.',
        ],
      },
      {
        title: 'Señales integradas: Area2D, Timer y Button',
        intro: 'Los nodos de Godot ya traen señales listas. Conectarlas desde código es igual que con las tuyas.',
        code: `extends Node2D

@onready var zona = $Area2D
@onready var temporizador = $Timer
@onready var boton = $CanvasLayer/BotonReiniciar

func _ready() -> void:
	# Un cuerpo entra al área (moneda, trampa, meta...)
	zona.body_entered.connect(_on_zona_body_entered)
	# El Timer llega a cero
	temporizador.timeout.connect(_on_timer_timeout)
	temporizador.start(5.0)
	# Se pulsa un botón
	boton.pressed.connect(_on_boton_pressed)

func _on_zona_body_entered(body: Node2D) -> void:
	if body.is_in_group("jugador"):
		print("¡El jugador entró a la zona!")
		body.sumar_moneda()

func _on_timer_timeout() -> void:
	print("Pasaron 5 segundos")
	$Enemigo.queue_free()

func _on_boton_pressed() -> void:
	get_tree().reload_current_scene()`,
        notes: [
          '<code>body_entered</code> llega con el cuerpo que tocó el área; <code>is_in_group("jugador")</code> filtra para que solo reaccione al jugador.',
          '<code>Timer.timeout</code> reemplaza esperar con un <code>while</code>: el motor te avisa cuando acabó el tiempo.',
          'También puedes conectar desde el panel <b>Nodo → Señales</b> del editor; el resultado es el mismo y aquí lo ves en código.',
        ],
      },
    ],
  },
};
