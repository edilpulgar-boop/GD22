// =====================================================================
//  Versión "jugable" de cada ejemplo de Godot 2D (examples2d.js).
//  El código real de Godot necesita nodos, física y el Inspector, que GDConsola no tiene.
//  Por eso cada ejemplo trae aquí una adaptación que SÍ corre en las escenas 🎮:
//  la lógica es la misma, pero moviendo `player`, `enemy`, `enemies`, `coins`... a mano.
//  Estructura: EXAMPLES_2D_SCENES[tema] = [ { scene, controls, code }, ... ]  (mismo orden que los ejemplos)
//  scene: 'character2d' (plataformas) | 'sandbox2d' (escenario libre, ver scene.js)
// =====================================================================
const EXAMPLES_2D_SCENES = {

  variables: [
    {
      scene: 'sandbox2d',
      controls: '← → mover · espacio: recibir 10 de daño',
      code: `# Adaptación de "Vida, velocidad y nodos del jugador".
# En Godot real el jugador es un CharacterBody2D y se mueve con move_and_slide();
# aquí movemos "player" a mano. Las variables y constantes se usan igual.
const VELOCIDAD_MAX = 300.0     # constante: nunca cambia
var vida = 100                  # cambia durante el juego
var velocidad := 0.0            # := deduce el tipo (float)
var nombre = "Jugador"
var texto = ""
var texto2 = ""

func _ready():
    print("Vida inicial: ", vida)

func _physics_process(delta):
    velocidad = VELOCIDAD_MAX * 0.5
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * velocidad * delta
    if Input.is_action_just_pressed("ui_select"):
        vida = max(vida - 10, 0)
    texto = nombre + ": " + str(vida) + " de vida"
    texto2 = "velocidad = " + str(velocidad)
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'flechas / WASD: mover y recoger monedas',
      code: `# Adaptación de "Contador de monedas con HUD".
# En Godot real el texto va en un Label (label.text = ...); aquí se dibuja con la variable "texto".
var monedas = 0
var puntos = 0
var texto = ""

func recoger_moneda():
    monedas += 1              # suma 1 a lo que había
    puntos += 50
    actualizar_hud()

func actualizar_hud():
    texto = "Monedas: %d  Puntos: %d" % [monedas, puntos]

func repartir_monedas():
    for i in range(6):
        coins.append(Vector2(80 + i * 90, 90 + (i % 3) * 110))

repartir_monedas()
actualizar_hud()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 220 * delta
    var quedan = []
    for c in coins:
        if c.distance_to(player.position) < 22:
            recoger_moneda()
        else:
            quedan.append(c)
    coins = quedan
    if coins.size() == 0:
        repartir_monedas()
`,
    },
  ],

  condicionales: [
    {
      scene: 'character2d',
      controls: '← → mover · espacio: saltar (solo en el suelo)',
      code: `# Adaptación de "Saltar solo si estás en el suelo".
# En Godot real: is_on_floor() y move_and_slide(). Aquí el "suelo" es y = 300.
const FUERZA_SALTO = -420.0
const GRAVEDAD = 900.0
var texto = ""

func en_suelo():
    return player.position.y >= 300

func _physics_process(delta):
    # Si NO está en el suelo, cae
    if not en_suelo():
        player.velocity.y += GRAVEDAD * delta

    # Salto: tecla recién pulsada Y pisando suelo
    if Input.is_action_just_pressed("ui_select") and en_suelo():
        player.velocity.y = FUERZA_SALTO

    # Dirección horizontal: -1, 0 o 1
    var dir = Input.get_axis("ui_left", "ui_right")
    if dir != 0:
        player.velocity.x = dir * 250.0
    else:
        player.velocity.x = move_toward(player.velocity.x, 0, 20.0)   # frena

    player.position.x += player.velocity.x * delta
    player.position.y += player.velocity.y * delta
    if player.position.y > 300:
        player.position.y = 300
        player.velocity.y = 0
    texto = "en el suelo: " + str(en_suelo())
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'flechas / WASD: acércate o aléjate del enemigo',
      code: `# Adaptación de "Estados del enemigo con if / elif / match".
# El enemigo patrulla de lado a lado, persigue si te acercas y "ataca" si estás encima.
enum Estado { PATRULLA, PERSEGUIR, ATACAR }
var estado = Estado.PATRULLA
var dir_patrulla = 1
var texto = ""
var texto2 = ""

func nombre_estado():
    match estado:
        Estado.PATRULLA:
            return "PATRULLA"
        Estado.PERSEGUIR:
            return "PERSEGUIR"
        Estado.ATACAR:
            return "ATACAR"

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta

    var distancia = enemy.position.distance_to(player.position)

    # 1) Decidir el estado según la distancia
    if distancia < 40:
        estado = Estado.ATACAR
    elif distancia < 200:
        estado = Estado.PERSEGUIR
    else:
        estado = Estado.PATRULLA

    # 2) Actuar según el estado
    texto2 = ""
    match estado:
        Estado.PATRULLA:
            enemy.position.x += dir_patrulla * 60 * delta
            if enemy.position.x > 560 or enemy.position.x < 40:
                dir_patrulla *= -1
        Estado.PERSEGUIR:
            enemy.position = enemy.position.move_toward(player.position, 120 * delta)
        Estado.ATACAR:
            texto2 = "¡Golpe!"
    texto = "distancia: " + str(int(distancia)) + "  ->  estado: " + nombre_estado()
`,
    },
  ],

  bucles: [
    {
      scene: 'sandbox2d',
      controls: 'espacio: crear otra fila de enemigos',
      code: `# Adaptación de "Crear una fila de enemigos con for".
# En Godot real: escena_enemigo.instantiate() + add_child(). Aquí agregamos posiciones a "enemies".
var fila = 0
var texto = ""

func crear_fila(cantidad):
    for i in range(cantidad):          # i vale 0, 1, 2, 3, 4
        enemies.append(Vector2(100 + i * 80, 70 + fila * 60))
    fila += 1

crear_fila(5)

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    if Input.is_action_just_pressed("ui_select") and fila < 5:
        crear_fila(5)
    texto = "Enemigos: " + str(enemies.size()) + "   (espacio: otra fila)"
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'flechas: moverte · espacio: eliminar enemigos lejanos',
      code: `# Adaptación de "Recorrer un grupo y usar break / while".
# En Godot real: get_tree().get_nodes_in_group("enemigos"). Aquí el "grupo" es la lista enemies.
var texto = ""

func llenar():
    for i in range(10):
        enemies.append(Vector2(randf_range(40, 560), randf_range(40, 360)))

func eliminar_lejanos(centro, radio):
    var cerca = []
    for e in enemies:
        if e.distance_to(centro) <= radio:
            cerca.append(e)
    enemies = cerca

func hay_enemigo_cerca(centro):
    for e in enemies:
        if e.distance_to(centro) < 100:
            return true         # corta el bucle y la función
    return false

llenar()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    if Input.is_action_just_pressed("ui_select"):
        eliminar_lejanos(player.position, 150)
        if enemies.size() == 0:
            llenar()
    texto = "Enemigos: " + str(enemies.size()) + "   ¿hay uno a menos de 100 px?: " + str(hay_enemigo_cerca(player.position))
`,
    },
  ],

  funciones: [
    {
      scene: 'sandbox2d',
      controls: 'espacio: recibir 25 de daño · ↑: curar 15 · ← →: mover',
      code: `# Adaptación de "Daño y curación con parámetros y return".
const VIDA_MAXIMA = 100
var vida = 100
var texto = ""
var texto2 = ""

func recibir_dano(cantidad: int) -> void:
    vida = max(vida - cantidad, 0)     # nunca baja de 0
    if esta_muerto():
        morir()

func curar(cantidad: int) -> void:
    vida = min(vida + cantidad, VIDA_MAXIMA)   # nunca pasa del máximo

func esta_muerto() -> bool:
    return vida <= 0

func porcentaje_vida() -> float:
    return float(vida) / VIDA_MAXIMA * 100.0

func morir():
    texto2 = "¡Fin del juego!"

func _physics_process(delta):
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * 200 * delta
    texto2 = ""
    if Input.is_action_just_pressed("ui_select"):
        recibir_dano(25)
    if Input.is_action_just_pressed("ui_up"):
        curar(15)
    if esta_muerto():
        morir()
    texto = "Vida: " + str(vida) + "  (" + str(porcentaje_vida()) + "%)"
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'espacio: disparar a la derecha · ↑: disparo fuerte hacia arriba · ← →: mover',
      code: `# Adaptación de "Disparar con parámetros por defecto".
# Si no pasas argumentos, dispara a la derecha con velocidad 400.
var texto = "espacio: disparar()   ·   flecha arriba: disparar(Vector2.UP, 700.0)"

func disparar(direccion = Vector2.RIGHT, velocidad = 400.0):
    bullets.append({"position": player.position, "velocity": direccion.normalized() * velocidad})

func _physics_process(delta):
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * 200 * delta

    if Input.is_action_just_pressed("ui_select"):
        disparar()                          # usa los valores por defecto
    if Input.is_action_just_pressed("ui_up"):
        disparar(Vector2.UP, 700.0)         # los reemplaza

    var vivas = []
    for b in bullets:
        b["position"] += b["velocity"] * delta
        var p = b["position"]
        if p.x >= 0 and p.x <= screen_size.x and p.y >= 0 and p.y <= screen_size.y:
            vivas.append(b)
    bullets = vivas
`,
    },
  ],

  funciones2d: [
    {
      scene: 'character2d',
      controls: 'espacio: saltar · el personaje camina solo y da la vuelta en los bordes',
      code: `# Adaptación de "Gravedad, límite de pantalla y dar la vuelta".
# En Godot real: is_on_floor() / is_on_wall() / move_and_slide(). Aquí el suelo es y = 300
# y las "paredes" son los bordes de la pantalla.
const GRAVEDAD = 900.0
const ANCHO_PANTALLA = 600.0
var direccion = 1          # 1 = derecha, -1 = izquierda
var texto = ""

func aplicar_gravedad(delta):
    if player.position.y < 300:
        player.velocity.y += GRAVEDAD * delta

func dentro_de_pantalla():
    return player.position.x >= 0 and player.position.x <= ANCHO_PANTALLA

func dar_la_vuelta_en_pared():
    if player.position.x <= 16 and direccion < 0:
        direccion *= -1               # invierte el sentido
    elif player.position.x >= ANCHO_PANTALLA - 16 and direccion > 0:
        direccion *= -1

func _physics_process(delta):
    aplicar_gravedad(delta)
    dar_la_vuelta_en_pared()
    if Input.is_action_just_pressed("ui_select") and player.position.y >= 300:
        player.velocity.y = -420
    player.velocity.x = direccion * 120.0
    player.position.x += player.velocity.x * delta
    player.position.y += player.velocity.y * delta
    if player.position.y > 300:
        player.position.y = 300
        player.velocity.y = 0
    player.position.x = clamp(player.position.x, 0.0, ANCHO_PANTALLA)
    texto = "direccion = " + str(direccion) + "   dentro de pantalla: " + str(dentro_de_pantalla())
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'flechas: moverte (la línea naranja marca al más cercano) · espacio: eliminarlo',
      code: `# Adaptación de "Enemigo más cercano y colisión con rectángulos".
# La línea naranja une al jugador con el enemigo más cercano.
var objetivo = null
var texto = ""

func repartir():
    for i in range(6):
        enemies.append(Vector2(randf_range(40, 560), randf_range(40, 360)))

func enemigo_mas_cercano(desde):
    var mejor = null
    var mejor_dist = INF                  # infinito: cualquiera será menor
    for e in enemies:
        var d = desde.distance_squared_to(e)
        if d < mejor_dist:
            mejor_dist = d
            mejor = e
    return mejor

repartir()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    objetivo = enemigo_mas_cercano(player.position)
    if Input.is_action_just_pressed("ui_select") and objetivo != null:
        enemies.erase(objetivo)
        objetivo = enemigo_mas_cercano(player.position)
        if objetivo == null:
            repartir()
    texto = "Enemigos: " + str(enemies.size()) + "   (espacio: eliminar el más cercano)"
`,
    },
  ],

  vector2: [
    {
      scene: 'sandbox2d',
      controls: 'flechas / WASD (prueba las diagonales)',
      code: `# Adaptación de "Mover al jugador en 8 direcciones".
# get_vector devuelve un Vector2 ya normalizado: en diagonal NO va más rápido.
const VELOCIDAD = 220.0
var texto = ""
var texto2 = ""

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.velocity = dir * VELOCIDAD            # vector * número = escala el largo
    player.position += player.velocity * delta
    player.position = player.position.clamp(Vector2(0, 0), screen_size)
    if dir.length() > 0:
        player.facing = dir.normalized()
    texto = "dir = " + str(dir)
    texto2 = "largo de la velocidad = " + str(player.velocity.length())
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'flechas / WASD: muévete y mira cómo te siguen',
      code: `# Adaptación de "Perseguir al jugador, lerp y distancia".
# Enemigo 1: usa direction_to (rápido y recto). Enemigo 2: usa lerp (se acerca suavizando, como una cámara).
const VELOCIDAD = 120.0
var seguidor = {"position": Vector2(60, 350)}
enemies.append(seguidor)
var texto = ""

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta

    var distancia = enemy.position.distance_to(player.position)
    if distancia > 30:
        # vector unitario que apunta hacia el jugador
        var d = enemy.position.direction_to(player.position)
        enemy.position += d * VELOCIDAD * delta

    # lerp(a, b, t): un punto intermedio; con t pequeño se acerca suave
    seguidor["position"] = seguidor["position"].lerp(player.position, 2.0 * delta)
    texto = "distancia al enemigo: " + str(int(distancia))
`,
    },
  ],

  godot4: [
    {
      scene: 'sandbox2d',
      controls: '← → mover',
      code: `# Adaptación de "Anatomía de un script: _ready, @export y @onready".
# _ready corre UNA vez al arrancar; _physics_process corre cada frame (~60 veces por segundo).
@export var velocidad: float = 200.0      # en Godot real sería editable desde el Inspector
var frames = 0
var listo = false
var texto = ""
var texto2 = ""

func _ready() -> void:
    listo = true
    print("_ready se ejecutó una sola vez")

func _physics_process(delta: float) -> void:
    frames += 1
    var dir := Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * velocidad * delta
    texto = "_ready ya se ejecutó: " + str(listo)
    texto2 = "_physics_process se ha llamado " + str(frames) + " veces"
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'espacio: sumar una moneda · ← → mover',
      code: `# Adaptación de "Tipos numéricos: int, float y delta".
# Fíjate cómo cambia el resultado según mezcles int o float.
var monedas: int = 7
var total: int = 10
var velocidad: float = 150.0
var texto = ""
var texto2 = ""
var texto3 = ""

func calcular():
    texto = "int / int      ->  " + str(monedas / total)                     # división entera
    texto2 = "float / int    ->  " + str(float(monedas) / total)           # con decimales
    texto3 = "porcentaje     ->  " + str(int(float(monedas) / total * 100)) + " %"

calcular()

func _physics_process(delta: float) -> void:
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * velocidad * delta      # float * float = float
    if Input.is_action_just_pressed("ui_select") and monedas < total:
        monedas += 1
        calcular()
`,
    },
  ],

  arrays: [
    {
      scene: 'sandbox2d',
      controls: 'espacio: recoger un objeto nuevo · ← → mover · el enemigo patrulla la ruta',
      code: `# Adaptación de "Inventario y puntos de patrulla".
# El enemigo recorre los puntos del array "ruta" y vuelve al primero (módulo %).
var inventario = ["espada", "poción"]
var ruta = [Vector2(100, 300), Vector2(450, 300), Vector2(450, 100)]
var indice_ruta = 0
var posibles = ["llave", "escudo", "mapa", "arco"]
var n = 0
var texto = ""
var texto2 = ""
enemy.position = ruta[0]

func recoger(objeto):
    if objeto in inventario:
        texto2 = "Ya tienes " + objeto
        return
    inventario.append(objeto)             # agrega al final
    texto2 = "Recogiste: " + objeto

func _physics_process(delta):
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * 200 * delta
    if Input.is_action_just_pressed("ui_select"):
        recoger(posibles[n % posibles.size()])
        n += 1

    var destino = ruta[indice_ruta]       # acceso por índice
    if enemy.position.distance_to(destino) < 5:
        indice_ruta = (indice_ruta + 1) % ruta.size()   # vuelve a 0 al final
    enemy.position += enemy.position.direction_to(destino) * 100 * delta
    texto = "inventario (" + str(inventario.size()) + "): " + str(inventario)
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'espacio: eliminar a los enemigos débiles (vida < 20)',
      code: `# Adaptación de "Filtrar y ordenar enemigos".
# Cada enemigo es un diccionario con "position" y "vida" (el número rojo que ves encima).
var texto = ""
var texto2 = ""

func es_debil(e):
    return e["vida"] < 20

func es_fuerte(e):
    return e["vida"] >= 20

func crear():
    for i in range(7):
        enemies.append({"position": Vector2(60 + i * 80, 110 + (i % 2) * 170), "vida": 5 + (i * 13) % 40})

crear()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta

    var debiles = enemies.filter(es_debil)        # solo los que cumplen la condición
    var vida_total = 0
    for e in enemies:
        vida_total += e["vida"]
    texto = "débiles: " + str(debiles.size()) + " de " + str(enemies.size())
    texto2 = "vida total de todos: " + str(vida_total)

    if Input.is_action_just_pressed("ui_select"):
        enemies = enemies.filter(es_fuerte)
        if enemies.size() == 0:
            crear()
`,
    },
  ],

  diccionarios: [
    {
      scene: 'sandbox2d',
      controls: 'espacio: ataque +3 · ↑: agregar la clave "velocidad"',
      code: `# Adaptación de "Estadísticas y datos de un objeto".
var stats = {"vida": 100, "ataque": 12, "defensa": 5}
var texto = ""
var texto2 = ""
var texto3 = ""

func mostrar():
    var lineas = ""
    for clave in stats:                   # recorre las claves
        lineas += clave + "=" + str(stats[clave]) + "   "
    texto = lineas
    texto2 = "¿tiene defensa?: " + str(stats.has("defensa")) + "   ¿tiene magia?: " + str(stats.has("magia"))

mostrar()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    if Input.is_action_just_pressed("ui_select"):
        stats["ataque"] += 3              # modificar
        mostrar()
    if Input.is_action_just_pressed("ui_up") and not stats.has("velocidad"):
        stats["velocidad"] = 200          # agregar clave nueva
        mostrar()
    texto3 = "stats tiene " + str(stats.size()) + " claves"
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'flechas: mover · espacio: guardar partida · ↑: cargar (vuelves al punto guardado)',
      code: `# Adaptación de "Guardar y cargar partida".
# En Godot real el diccionario se convierte a JSON y se guarda en un archivo (user://).
# Aquí nos quedamos en memoria: guardas tu posición y luego vuelves a ella.
var datos = {"nivel": 1, "monedas": 0, "posicion": {"x": 300.0, "y": 200.0}}
var marca = null
var texto = "espacio: guardar   ·   ↑: cargar"
var texto2 = ""

func guardar():
    datos["posicion"]["x"] = player.position.x
    datos["posicion"]["y"] = player.position.y
    marca = Vector2(datos["posicion"]["x"], datos["posicion"]["y"])
    texto2 = "Guardado en " + str(marca)

func cargar():
    if marca == null:
        texto2 = "No hay nada guardado"
        return
    player.position = Vector2(datos["posicion"]["x"], datos["posicion"]["y"])
    texto2 = "Partida cargada"

func _physics_process(delta):
    var mov = Vector2(Input.get_axis("ui_left", "ui_right"), Input.get_axis("ui_up", "ui_down"))
    player.position += mov * 200 * delta
    if Input.is_action_just_pressed("ui_select"):
        guardar()
`,
    },
  ],

  tipado: [
    {
      scene: 'sandbox2d',
      controls: '← →: cambiar de arma · espacio: atacar',
      code: `# Adaptación de "Constantes y enum para un arma".
enum Arma { PUNOS, ESPADA, ARCO }
const DANO = [5, 20, 12]                         # el daño de cada arma, en el orden del enum
const NOMBRES = ["PUNOS", "ESPADA", "ARCO"]
var arma_actual: int = Arma.PUNOS
var municion: int = 10
var vida_enemigo: int = 100
var texto = ""
var texto2 = ""

func cambiar_arma(nueva: int) -> void:
    arma_actual = nueva
    texto2 = "Ahora usas: " + NOMBRES[nueva]

func atacar() -> int:
    if arma_actual == Arma.ARCO and municion <= 0:
        texto2 = "Sin flechas"
        return 0
    if arma_actual == Arma.ARCO:
        municion -= 1
    return DANO[arma_actual]

func _physics_process(delta):
    if Input.is_action_just_pressed("ui_right"):
        cambiar_arma((arma_actual + 1) % 3)
    if Input.is_action_just_pressed("ui_left"):
        cambiar_arma((arma_actual + 2) % 3)
    if Input.is_action_just_pressed("ui_select"):
        vida_enemigo -= atacar()
        if vida_enemigo <= 0:
            vida_enemigo = 100
            texto2 = "¡Enemigo derrotado! Reaparece con 100"
    texto = "Arma: " + NOMBRES[arma_actual] + "   daño: " + str(DANO[arma_actual]) + "   flechas: " + str(municion)
    enemy.position.y = 80 + (100 - vida_enemigo) * 2      # el enemigo baja a medida que pierde vida
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'espacio: perder una vida · ← → ↑ ↓ mover (el enemigo te persigue)',
      code: `# Adaptación de "Tipado estático en funciones de juego".
# Todo lleva tipo: Godot avisa de errores antes de ejecutar.
const MAX_VIDAS: int = 3
var vidas: int = MAX_VIDAS
var tiempo: float = 0.0
var activo: bool = true
var invulnerable: float = 0.0
var texto = ""
var texto2 = ""

func dos_digitos(n: int) -> String:
    if n < 10:
        return "0" + str(n)
    return str(n)

func perder_vida() -> void:
    vidas -= 1
    invulnerable = 1.0
    if vidas <= 0:
        activo = false

func _physics_process(delta: float) -> void:
    if not activo:
        texto = "GAME OVER"
        return
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    enemy.position = enemy.position.move_toward(player.position, 60 * delta)
    tiempo += delta
    invulnerable -= delta
    if Input.is_action_just_pressed("ui_select") and invulnerable <= 0:
        perder_vida()
    if enemy.position.distance_to(player.position) < 24 and invulnerable <= 0:
        perder_vida()
    var seg := int(tiempo)
    texto = "Tiempo " + dos_digitos(int(seg / 60)) + ":" + dos_digitos(seg % 60)
    texto2 = "Vidas: " + str(vidas)
`,
    },
  ],

  clases: [
    {
      scene: 'sandbox2d',
      controls: 'flechas: moverte · espacio: golpear a los enemigos cercanos (10 de daño)',
      code: `# Adaptación de "Enemigo base y enemigos que heredan".
# Enemigo es la clase base; Slime la reutiliza y cambia lo que la hace distinta.
class Enemigo:
    var position = Vector2(0, 0)
    var vida = 30
    var velocidad = 80.0

    func _init(pos, vida_inicial = 30):
        position = pos
        vida = vida_inicial

    func recibir_dano(cantidad):
        vida -= cantidad

    func mover(delta, objetivo):
        position = position.move_toward(objetivo, velocidad * delta)

class Slime:
    extends Enemigo           # hereda vida, velocidad, mover(), recibir_dano()...

    func _init(pos):
        position = pos
        vida = 15            # el slime tiene menos vida...
        velocidad = 40.0     # ...y es más lento

var texto = ""

func crear():
    enemies.append(Enemigo.new(Vector2(80, 80)))
    enemies.append(Slime.new(Vector2(520, 320)))
    enemies.append(Enemigo.new(Vector2(520, 80), 45))
    enemies.append(Slime.new(Vector2(80, 320)))

crear()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    var vivos = []
    for e in enemies:
        e.mover(delta, player.position)           # cada clase usa su propia velocidad
        if Input.is_action_just_pressed("ui_select") and e.position.distance_to(player.position) < 90:
            e.recibir_dano(10)
        if e.vida > 0:
            vivos.append(e)
    enemies = vivos
    if enemies.size() == 0:
        crear()
    texto = "El número rojo es la vida. Los más lentos son Slime."
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'flechas: recoge monedas y mira el valor de tu mochila',
      code: `# Adaptación de "Clase interna para datos de un ítem".
class Item:
    var nombre
    var cantidad
    var precio

    func _init(n, c, p):
        nombre = n
        cantidad = c
        precio = p

    func valor_total():
        return cantidad * precio

    func describir():
        return "%s x%d" % [nombre, cantidad]

var mochila = []
var texto = ""
var texto2 = ""

func recoger_moneda():
    for item in mochila:
        if item.nombre == "Moneda":
            item.cantidad += 1
            return
    mochila.append(Item.new("Moneda", 1, 5))

func repartir():
    for i in range(5):
        coins.append(Vector2(randf_range(40, 560), randf_range(40, 360)))

repartir()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 220 * delta
    var quedan = []
    for c in coins:
        if c.distance_to(player.position) < 22:
            recoger_moneda()
        else:
            quedan.append(c)
    coins = quedan
    if coins.size() == 0:
        repartir()
    var total = 0
    var detalle = ""
    for item in mochila:
        total += item.valor_total()
        detalle += item.describir() + " "
    texto = "Mochila: " + detalle
    texto2 = "Valor de la mochila: " + str(total)
`,
    },
  ],

  senales: [
    {
      scene: 'sandbox2d',
      controls: 'flechas: recoge monedas (el "HUD" reacciona a la señal) · tocar al enemigo emite "murio"',
      code: `# Adaptación de "Moneda que avisa al HUD con una señal".
# El jugador solo EMITE la señal; el "HUD" (las funciones _on_...) se conecta y reacciona.
signal monedas_cambiaron
signal murio

var monedas = 0
var texto = "HUD: Monedas: 0"
var texto2 = ""

# --- "hud.gd" ---
func _on_monedas_cambiaron(total):
    texto = "HUD: Monedas: " + str(total)

func _on_jugador_murio():
    texto2 = "GAME OVER (el HUD reaccionó a la señal murio)"
    monedas = 0
    texto = "HUD: Monedas: 0"
    player.position = screen_size / 2

monedas_cambiaron.connect(_on_monedas_cambiaron)
murio.connect(_on_jugador_murio)

# --- "jugador.gd" ---
func sumar_moneda():
    monedas += 1
    monedas_cambiaron.emit(monedas)       # avisa a quien escuche

func repartir():
    for i in range(5):
        coins.append(Vector2(randf_range(40, 560), randf_range(40, 360)))

repartir()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 220 * delta
    enemy.position = enemy.position.move_toward(player.position, 50 * delta)
    var quedan = []
    for c in coins:
        if c.distance_to(player.position) < 22:
            sumar_moneda()
        else:
            quedan.append(c)
    coins = quedan
    if coins.size() == 0:
        repartir()
    if enemy.position.distance_to(player.position) < 24:
        murio.emit()
        enemy.position = Vector2(520, 80)
`,
    },
    {
      scene: 'sandbox2d',
      controls: 'flechas: entra al círculo punteado (señal body_entered) · cada 5 s salta el timeout',
      code: `# Adaptación de "Señales integradas: Area2D, Timer y Button".
# body_entered y timeout son señales que en Godot real emiten el Area2D y el Timer;
# aquí las emitimos nosotros para ver el mismo patrón.
signal body_entered
signal timeout

var zona = Vector2(450, 300)             # el círculo punteado (el Area2D)
var dentro = false
var veces = 0
var tiempo_restante = 5.0
var texto = ""
var texto2 = ""

func _on_zona_body_entered():
    veces += 1
    texto2 = "¡El jugador entró a la zona! (" + str(veces) + " veces)"

func _on_timer_timeout():
    enemy.position = Vector2(randf_range(40, 560), randf_range(40, 200))   # el enemigo se reubica

body_entered.connect(_on_zona_body_entered)
timeout.connect(_on_timer_timeout)

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta

    var ahora = player.position.distance_to(zona) < 40
    if ahora and not dentro:
        body_entered.emit()              # Area2D.body_entered
    dentro = ahora

    tiempo_restante -= delta
    if tiempo_restante <= 0:
        tiempo_restante = 5.0
        timeout.emit()                   # Timer.timeout
    texto = "Timer: " + str(int(tiempo_restante) + 1) + " s"
`,
    },
  ],
};

// Une cada demo con su ejemplo: EXAMPLES_2D[tema].items[i].scene = { scene, controls, code }
(function () {
  for (const topic of Object.keys(EXAMPLES_2D_SCENES)) {
    const items = EXAMPLES_2D[topic] && EXAMPLES_2D[topic].items;
    if (!items) continue;
    EXAMPLES_2D_SCENES[topic].forEach((demo, i) => { if (items[i]) items[i].scene = demo; });
  }
})();
